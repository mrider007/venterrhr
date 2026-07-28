import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { api, formatErrorMessage } from "@/lib/axios";
import {
  AnalyticsOverview,
  DepartmentAnalytics,
  ConcernsAnalytics,
  EngagementAnalytics,
  BusinessMember,
  CreateInvitePayload,
  BusinessRole,
} from "@/types/auth";

interface DashboardState {
  overview: AnalyticsOverview | null;
  departments: DepartmentAnalytics[] | null;
  concerns: ConcernsAnalytics | null;
  engagement: EngagementAnalytics | null;
  members: BusinessMember[] | null;
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  overview: null,
  departments: null,
  concerns: null,
  engagement: null,
  members: null,
  loading: false,
  error: null,
};

export const fetchOverview = createAsyncThunk<
  AnalyticsOverview,
  void,
  { rejectValue: string }
>("dashboard/fetchOverview", async (_, { rejectWithValue }) => {
  try {
    return await api.get<AnalyticsOverview>("/business/analytics/overview");
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const fetchDepartments = createAsyncThunk<
  DepartmentAnalytics[],
  void,
  { rejectValue: string }
>("dashboard/fetchDepartments", async (_, { rejectWithValue }) => {
  try {
    return await api.get<DepartmentAnalytics[]>("/business/analytics/departments");
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const fetchConcerns = createAsyncThunk<
  ConcernsAnalytics,
  void,
  { rejectValue: string }
>("dashboard/fetchConcerns", async (_, { rejectWithValue }) => {
  try {
    return await api.get<ConcernsAnalytics>("/business/analytics/concerns");
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const fetchEngagement = createAsyncThunk<
  EngagementAnalytics,
  void,
  { rejectValue: string }
>("dashboard/fetchEngagement", async (_, { rejectWithValue }) => {
  try {
    return await api.get<EngagementAnalytics>("/business/analytics/engagement");
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const fetchMembers = createAsyncThunk<
  BusinessMember[],
  void,
  { rejectValue: string }
>("dashboard/fetchMembers", async (_, { rejectWithValue }) => {
  try {
    return await api.get<BusinessMember[]>("/business/members");
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const createInvite = createAsyncThunk<
  void,
  CreateInvitePayload | CreateInvitePayload[],
  { rejectValue: string }
>("dashboard/createInvite", async (payload, { dispatch, rejectWithValue }) => {
  try {
    await api.post("/business/invites", payload);
    dispatch(fetchMembers());
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const kickMember = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("dashboard/kickMember", async (userId, { rejectWithValue }) => {
  try {
    await api.delete(`/business/members/${userId}`);
    return userId;
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

export const updateMemberRole = createAsyncThunk<
  { userId: number; role: BusinessRole },
  { userId: number; role: BusinessRole },
  { rejectValue: string }
>("dashboard/updateMemberRole", async ({ userId, role }, { rejectWithValue }) => {
  try {
    await api.patch(`/business/members/${userId}/role`, { role });
    return { userId, role };
  } catch (err: any) {
    return rejectWithValue(formatErrorMessage(err));
  }
});

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    clearDashboardError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Overview
    builder.addCase(fetchOverview.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchOverview.fulfilled, (state, action: PayloadAction<AnalyticsOverview>) => {
      state.loading = false;
      state.overview = action.payload;
    });
    builder.addCase(fetchOverview.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Error loading overview";
    });

    // Departments
    builder.addCase(fetchDepartments.fulfilled, (state, action: PayloadAction<DepartmentAnalytics[]>) => {
      state.departments = action.payload;
    });

    // Concerns
    builder.addCase(fetchConcerns.fulfilled, (state, action: PayloadAction<ConcernsAnalytics>) => {
      state.concerns = action.payload;
    });

    // Engagement
    builder.addCase(fetchEngagement.fulfilled, (state, action: PayloadAction<EngagementAnalytics>) => {
      state.engagement = action.payload;
    });

    // Members
    builder.addCase(fetchMembers.fulfilled, (state, action: PayloadAction<BusinessMember[]>) => {
      state.members = action.payload;
    });

    // Kick member local update
    builder.addCase(kickMember.fulfilled, (state, action: PayloadAction<number>) => {
      if (state.members) {
        state.members = state.members.filter((m) => m.userId !== action.payload && m.user?.id !== action.payload);
      }
    });

    // Update role local update
    builder.addCase(updateMemberRole.fulfilled, (state, action) => {
      if (state.members) {
        const member = state.members.find((m) => m.userId === action.payload.userId || m.user?.id === action.payload.userId);
        if (member) {
          member.role = action.payload.role;
        }
      }
    });
  },
});

export const { clearDashboardError } = dashboardSlice.actions;
export default dashboardSlice.reducer;
