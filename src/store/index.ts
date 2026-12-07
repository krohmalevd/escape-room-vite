import {
  combineReducers,
  configureStore,
} from '@reduxjs/toolkit';
import axios from 'axios';
import { StatusCodes } from 'http-status-codes';
import { createAPI } from '../services/api';
import { getToken, dropToken } from '../services/token';
import { questProcess } from './quest-process/quest-process';
import { userProcess } from './user-process/user-process';
import { bookingProcess } from './booking-process/booking-process';
import { checkAuthAction } from './api-actions';

const api = createAPI();

const rootReducer = combineReducers({
  quests: questProcess.reducer,
  user: userProcess.reducer,
  booking: bookingProcess.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      },
    }),
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === StatusCodes.UNAUTHORIZED &&
      getToken()
    ) {
      dropToken();
      store.dispatch(checkAuthAction());
    }

    return Promise.reject(error);
  },
);
