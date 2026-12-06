import { createAsyncThunk } from '@reduxjs/toolkit';
import axios, { AxiosInstance } from 'axios';
import { generatePath } from 'react-router-dom';
import { APIRoute, RequestStatus } from '../const';
import { Quest, QuestDetails } from '../types/quest';

export const fetchQuestsAction = createAsyncThunk<
  Quest[],
  undefined,
  { extra: AxiosInstance }
>(
  'quests/fetchQuests',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Quest[]>(APIRoute.Quest);

    return data;
  },
);

export const fetchQuestAction = createAsyncThunk<
  QuestDetails,
  string,
  {
    extra: AxiosInstance;
    rejectValue: RequestStatus.NotFound | RequestStatus.Error;
  }
>(
  'quests/fetchQuest',
  async (id, { extra: api, signal, rejectWithValue }) => {
    try {
      const { data } = await api.get<QuestDetails>(
        generatePath(APIRoute.QuestDetails, { id }),
        { signal },
      );

      return data;
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 404
      ) {
        return rejectWithValue(RequestStatus.NotFound);
      }

      return rejectWithValue(RequestStatus.Error);
    }
  },
);
