import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  authStatus: false,
  type: "",
  id: "",
  email: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { type, id, email } = action.payload;
      state.authStatus = true;
      state.type = type;
      state.id = id;
      state.email = email;
      console.log(state.authStatus, state.type, state.id, state.email);
    },
    logout: (state) => {
      state.authStatus = false;
      state.type = "";
      state.id = "";
      state.email = "";
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
