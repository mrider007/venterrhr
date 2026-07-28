"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store, useAppDispatch } from "@/store/store";
import { fetchProfile } from "@/store/authSlice";

function AuthHydrator({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("venterr_token");
      if (token) {
        dispatch(fetchProfile());
      }
    }
  }, [dispatch]);

  return <>{children}</>;
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthHydrator>{children}</AuthHydrator>
    </Provider>
  );
}
export default ReduxProvider;
