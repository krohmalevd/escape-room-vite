import { createSlice } from '@reduxjs/toolkit';
import { Quest, QuestDetails } from '../../types/quest';
import { RequestStatus } from '../../const';
import {
  fetchQuestsAction,
  fetchQuestAction,
} from '../api-actions';

type QuestProcess = {
  quests: Quest[];
  isQuestsLoading: boolean;
  hasQuestsError: boolean;
  details: {
    quest: QuestDetails | null;
    status: RequestStatus;
    questId: string | null;
    requestId: string | null;
  };
};

const initialState: QuestProcess = {
  quests: [],
  isQuestsLoading: true,
  hasQuestsError: false,
  details: {
    quest: null,
    status: RequestStatus.Idle,
    questId: null,
    requestId: null,
  },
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
      })
      .addCase(fetchQuestAction.pending, (state, action) => {
        state.details.quest = null;
        state.details.status = RequestStatus.Loading;
        state.details.questId = action.meta.arg;
        state.details.requestId = action.meta.requestId;
      })
      .addCase(fetchQuestAction.fulfilled, (state, action) => {
        if (state.details.requestId !== action.meta.requestId) {
          return;
        }

        state.details.quest = action.payload;
        state.details.status = RequestStatus.Success;
        state.details.requestId = null;
      })
      .addCase(fetchQuestAction.rejected, (state, action) => {
        if (state.details.requestId !== action.meta.requestId) {
          return;
        }

        state.details.requestId = null;

        if (action.meta.aborted) {
          state.details.status = RequestStatus.Idle;
          return;
        }

        state.details.status =
          action.payload ?? RequestStatus.Error;
      });
  },
});
