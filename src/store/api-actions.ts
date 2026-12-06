import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosInstance } from 'axios';
import { APIRoute } from '../const';
import { Quest } from '../types/quest';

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
