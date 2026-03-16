import { createSlice } from "@reduxjs/toolkit";

/* ================= LOAD FROM LOCAL STORAGE ================= */

const authData = JSON.parse(localStorage.getItem("auth"));

const initialState = authData || {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
};

/* ================= SLICE ================= */

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    /* ================= LOGIN ================= */

    loginSuccess: (state, action) => {
      const { user, accessToken, refreshToken } = action.payload;

      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      state.isAuthenticated = true;

      /* SAVE TO LOCAL STORAGE */
      localStorage.setItem(
        "auth",
        JSON.stringify({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
        })
      );
    },

    /* ================= LOGOUT ================= */

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      /* CLEAR STORAGE */
      localStorage.removeItem("auth");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;