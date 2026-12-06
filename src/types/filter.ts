import {
  QuestType,
  QuestLevel,
  ALL_QUEST_TYPES,
  ANY_QUEST_LEVEL,
} from '../const';

export type QuestTypeFilterValue =
  QuestType | typeof ALL_QUEST_TYPES;

export type QuestLevelFilterValue =
  QuestLevel | typeof ANY_QUEST_LEVEL;

