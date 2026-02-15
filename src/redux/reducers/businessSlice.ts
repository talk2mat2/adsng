import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  first_name: '',
  last_name: '',
  email: '',
  quote: {
    sub_category_id: null,
    expertise: "",
    budget: null,
    start_date: null,
    end_date: null,
    address: null,
    description: null,
  },
};

export const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    saveData: (state, action) => {
      Object.assign(state, action.payload);
    },
    updateQuote: (state, action) => {
      if (!state.quote) {
        state.quote = { ...initialState.quote };
      }
      Object.assign(state.quote, action.payload);
    },
  },
});

export const { saveData, updateQuote } = businessSlice.actions;

export default businessSlice.reducer;
