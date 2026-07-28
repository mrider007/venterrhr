import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { api, ApiError, formatErrorMessage } from "@/lib/axios";
import {
  LoginCredentials,
  LoginResponse,
  AcceptInvitePayload,
  BusinessProfile,
  BusinessRole,
  User,
  BusinessInfo,
} from "@/types/auth";

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: User | null;
  business: BusinessInfo | null;
  role: BusinessRole | null;
  profile: BusinessProfile | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const getStoredToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("venterr_token") : null;
const getStoredRefreshToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("venterr_refreshToken") : null;

const initialState: AuthState = {
  token: getStoredToken(),
  refreshToken: getStoredRefreshToken(),
  user: null,
  business: null,
  role: null,
  profile: null,
  isAuthenticated: !!getStoredToken(),
  status: "idle",
  error: null,
};

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginCredentials,
  { rejectValue: string }
>("auth/loginUser", async (credentials, { rejectWithValue }) => {
  try {
    const response = await api.post<LoginResponse>("/business/auth/login", credentials);
    if (response.token) {
      localStorage.setItem("venterr_token", response.token);
      if (response.refreshToken) {
        localStorage.setItem("venterr_refreshToken", response.refreshToken);
      }
    }
    return response;
  } catch (err: any) {
    const msg = formatErrorMessage(err);
    return rejectWithValue(msg);
  }
});

export const acceptInvite = createAsyncThunk<
  LoginResponse,
  AcceptInvitePayload,
  { rejectValue: string }
>("auth/acceptInvite", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post<LoginResponse>("/business/auth/accept-invite", payload);
    if (response.token) {
      localStorage.setItem("venterr_token", response.token);
      if (response.refreshToken) {
        localStorage.setItem("venterr_refreshToken", response.refreshToken);
      }
    }
    return response;
  } catch (err: any) {
    const msg = formatErrorMessage(err);
    return rejectWithValue(msg);
  }
});

export const fetchProfile = createAsyncThunk<
  BusinessProfile,
  void,
  { rejectValue: string }
>("auth/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get<BusinessProfile>("/business/auth/me");
    return response;
  } catch (err: any) {
    const msg = formatErrorMessage(err);
    return rejectWithValue(msg);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.refreshToken = null;
      state.user = null;
      state.business = null;
      state.role = null;
      state.profile = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("venterr_token");
        localStorage.removeItem("venterr_refreshToken");
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(loginUser.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
      state.status = "succeeded";
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.user = action.payload.user;
      state.business = action.payload.business;
      state.role = action.payload.role;
      state.isAuthenticated = true;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload || "Login failed";
    });

    // Accept Invite
    builder.addCase(acceptInvite.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(acceptInvite.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
      state.status = "succeeded";
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.user = action.payload.user;
      state.business = action.payload.business;
      state.role = action.payload.role;
      state.isAuthenticated = true;
    });
    builder.addCase(acceptInvite.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload || "Invite acceptance failed";
    });

    // Fetch Profile
    builder.addCase(fetchProfile.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchProfile.fulfilled, (state, action: PayloadAction<BusinessProfile>) => {
      state.status = "succeeded";
      state.profile = action.payload;
      state.role = action.payload.businessRole;
      state.isAuthenticated = true;
    });
    builder.addCase(fetchProfile.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload || "Failed to load profile";
    });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
