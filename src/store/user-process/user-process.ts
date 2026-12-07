import { createSlice } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../../const';
import {
  checkAuthAction,
  loginAction,
  logoutAction,
} from '../api-actions';

type UserProcess = {
  authorizationStatus: AuthorizationStatus;
  sessionError: string | null;
  isLogoutLoading: boolean;
};

const initialState: UserProcess = {
  authorizationStatus: AuthorizationStatus.Unknown,
  sessionError: null,
  isLogoutLoading: false,
};

export const userProcess = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(checkAuthAction.fulfilled, (state, action) => {
        state.authorizationStatus = action.payload;
        state.sessionError = null;
      })
      .addCase(checkAuthAction.rejected, (state) => {
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.sessionError = 'Не удалось проверить авторизацию';
      })
      .addCase(loginAction.fulfilled, (state) => {
        state.authorizationStatus = AuthorizationStatus.Auth;
        state.sessionError = null;
      })
      .addCase(logoutAction.pending, (state) => {
        state.isLogoutLoading = true;
        state.sessionError = null;
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.isLogoutLoading = false;
      })
      .addCase(logoutAction.rejected, (state) => {
        state.isLogoutLoading = false;
        state.sessionError = 'Не удалось завершить сеанс';
      });
  },
});
