import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthResponseDTO } from "@/types/Auth/auth.type";
import { setToken, removeToken } from "@/lib/localStorage";

export interface AuthState {
  user: AuthResponseDTO | null;
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthResponseDTO; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      setToken(action.payload.token);
    },
    updateUser: (state, action: PayloadAction<AuthResponseDTO>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      removeToken();
    },
  },
});

export const { setCredentials, updateUser, logout } = authSlice.actions;
export default authSlice.reducer;
