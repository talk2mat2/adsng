import { createSlice } from '@reduxjs/toolkit';
import { IUser } from '../../interfaces/user';

const initialState: IUser = {
  data: undefined,
  isLoggedIn: false,
  role: undefined,
  onboarded: false,
  referral_code: undefined,
};

export const usersSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logOut: state => {
      state.isLoggedIn = false;
      state.data = undefined;
      state.role = undefined;
    },
    logIn: (state, action) => {
      state.data = action.payload;
      state.isLoggedIn = true;
      state.onboarded = true;
      state.role = action.payload?.role;
    },
    onboareded: state => {
      state.onboarded = true;
    },
    logIn2: (state, action) => {
      state.data = action.payload;
      state.isLoggedIn = true;
      // state.onboarded = true;
      state.role = action.payload?.role;
    },
    updateUser: (state, action) => {
      state.data = action.payload;
    },
    updateReferralCode: (state, action) => {
      state.referral_code = action.payload;
    },
    removeReferralCode: state => {
      state.referral_code = undefined;
    },
    setOnboarded: (state, action) => {
      state.onboarded = action.payload;
    },
  },
});

export const {
  logIn,
  logOut,
  updateUser,
  logIn2,
  onboareded,
  updateReferralCode,
  removeReferralCode,
} = usersSlice.actions;

export default usersSlice.reducer;
