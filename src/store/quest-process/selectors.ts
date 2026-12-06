import { State } from '../../types/state';

export const getQuests = (state: State) =>
  state.quests.quests;

export const getIsQuestsLoading = (state: State) =>
  state.quests.isQuestsLoading;

export const getHasQuestsError = (state: State) =>
  state.quests.hasQuestsError;

export const getQuestDetails = (state: State) =>
  state.quests.details;
