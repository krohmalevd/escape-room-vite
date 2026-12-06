import {
  combineReducers,
  configureStore,
} from '@reduxjs/toolkit';
import { createAPI } from '../services/api';
import { questProcess } from './quest-process/quest-process';

const api = createAPI();

const rootReducer = combineReducers({
  quests: questProcess.reducer,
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
