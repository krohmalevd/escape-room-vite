import { State } from '../../types/state';

export const getAuthorizationStatus = (state: State) =>
  state.user.authorizationStatus;

export const getSessionError = (state: State) =>
  state.user.sessionError;

export const getIsLogoutLoading = (state: State) =>
  state.user.isLogoutLoading;
