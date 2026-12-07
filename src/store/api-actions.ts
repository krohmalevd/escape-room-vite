import { createAsyncThunk } from '@reduxjs/toolkit';
import axios, { AxiosInstance } from 'axios';
import { generatePath } from 'react-router-dom';
import { StatusCodes } from 'http-status-codes';
import {
  APIRoute,
  RequestStatus,
  AuthorizationStatus,
} from '../const';
import { Quest, QuestDetails } from '../types/quest';
import { AuthData, UserData } from '../types/user';
import {
  BookingPlace,
  BookingRequest,
  Reservation,
} from '../types/booking';
import {
  getToken,
  saveToken,
  dropToken,
} from '../services/token';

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
        error.response?.status === StatusCodes.NOT_FOUND
      ) {
        return rejectWithValue(RequestStatus.NotFound);
      }

      return rejectWithValue(RequestStatus.Error);
    }
  },
);

export const checkAuthAction = createAsyncThunk<
  AuthorizationStatus,
  undefined,
  { extra: AxiosInstance }
>(
  'user/checkAuth',
  async (_arg, { extra: api }) => {
    if (!getToken()) {
      return AuthorizationStatus.NoAuth;
    }

    try {
      await api.get<UserData>(APIRoute.Login);

      return AuthorizationStatus.Auth;
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === StatusCodes.UNAUTHORIZED
      ) {
        dropToken();

        return AuthorizationStatus.NoAuth;
      }

      throw error;
    }
  },
);

export const loginAction = createAsyncThunk<
  void,
  AuthData,
  { extra: AxiosInstance }
>(
  'user/login',
  async (authData, { extra: api }) => {
    const { data } = await api.post<UserData>(
      APIRoute.Login,
      authData,
    );

    saveToken(data.token);
  },
);

export const logoutAction = createAsyncThunk<
  void,
  undefined,
  { extra: AxiosInstance }
>(
  'user/logout',
  async (_arg, { extra: api }) => {
    await api.delete(APIRoute.Logout);
    dropToken();
  },
);

export const fetchBookingPlacesAction = createAsyncThunk<
  BookingPlace[],
  string,
  { extra: AxiosInstance }
>(
  'booking/fetchPlaces',
  async (id, { extra: api, signal }) => {
    const { data } = await api.get<BookingPlace[]>(
      generatePath(APIRoute.Booking, { id }),
      { signal },
    );

    return data;
  },
);

export const createReservationAction = createAsyncThunk<
  Reservation,
  BookingRequest,
  { extra: AxiosInstance }
>(
  'booking/createReservation',
  async ({ questId, data }, { extra: api }) => {
    const response = await api.post<Reservation>(
      generatePath(APIRoute.Booking, { id: questId }),
      data,
    );

    return response.data;
  },
);

export const fetchReservationsAction = createAsyncThunk<
  Reservation[],
  undefined,
  { extra: AxiosInstance }
>(
  'booking/fetchReservations',
  async (_arg, { extra: api, signal }) => {
    const { data } = await api.get<Reservation[]>(
      APIRoute.Reservation,
      { signal },
    );

    return data;
  },
);

export const deleteReservationAction = createAsyncThunk<
  string,
  string,
  { extra: AxiosInstance }
>(
  'booking/deleteReservation',
  async (id, { extra: api }) => {
    await api.delete(
      generatePath(APIRoute.ReservationDetails, { id }),
    );

    return id;
  },
);
