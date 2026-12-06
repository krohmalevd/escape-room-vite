import { createSlice } from '@reduxjs/toolkit';
import { Quest } from '../../types/quest';
import { fetchQuestsAction } from '../api-actions';

type QuestProcess = {
  quests: Quest[];
  isQuestsLoading: boolean;
  hasQuestsError: boolean;
};

const initialState: QuestProcess = {
  quests: [],
  isQuestsLoading: true,
  hasQuestsError: false,
};

export const questProcess = createSlice({
  name: 'quests',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchQuestsAction.pending, (state) => {
        state.isQuestsLoading = true;
        state.hasQuestsError = false;
      })
      .addCase(fetchQuestsAction.fulfilled, (state, action) => {
        state.quests = action.payload;
        state.isQuestsLoading = false;
      })
      .addCase(fetchQuestsAction.rejected, (state) => {
        state.isQuestsLoading = false;
        state.hasQuestsError = true;
      });
  },
});
