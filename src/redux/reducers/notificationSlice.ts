import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NotificationState {
  allNotifications: any[];
}

const initialState: NotificationState = {
  allNotifications: [],
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    saveNotifications: (state, action: PayloadAction<any[]>) => {
      state.allNotifications = action.payload;
    },
    clearNotifications: (state) => {
      state.allNotifications = [];
    },
  },
});

export const { saveNotifications, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
