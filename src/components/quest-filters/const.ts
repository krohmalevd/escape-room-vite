import {
  ALL_QUEST_TYPES,
  ANY_QUEST_LEVEL,
  QUEST_LEVEL_LABELS,
  QUEST_TYPE_LABELS,
  QuestLevel,
  QuestType
} from '../../const';

export const QUEST_TYPES = [
  {
    value: ALL_QUEST_TYPES,
    label: 'Все квесты',
    icon: '#icon-all-quests',
    width: 26,
  },
  {
    value: QuestType.Adventures,
    label: QUEST_TYPE_LABELS[QuestType.Adventures],
    icon: '#icon-adventure',
    width: 36,
  },
  {
    value: QuestType.Horror,
    label: QUEST_TYPE_LABELS[QuestType.Horror],
    icon: '#icon-horror',
    width: 30,
  },
  {
    value: QuestType.Mystic,
    label: QUEST_TYPE_LABELS[QuestType.Mystic],
    icon: '#icon-mystic',
    width: 30,
  },
  {
    value: QuestType.Detective,
    label: QUEST_TYPE_LABELS[QuestType.Detective],
    icon: '#icon-detective',
    width: 40,
  },
  {
    value: QuestType.SciFi,
    label: QUEST_TYPE_LABELS[QuestType.SciFi],
    icon: '#icon-sci-fi',
    width: 28,
  },
] as const;

export const QUEST_LEVELS = [
  {
    value: ANY_QUEST_LEVEL,
    label: 'Любой',
  },
  {
    value: QuestLevel.Easy,
    label: QUEST_LEVEL_LABELS[QuestLevel.Easy],
  },
  {
    value: QuestLevel.Medium,
    label: QUEST_LEVEL_LABELS[QuestLevel.Medium],
  },
  {
    value: QuestLevel.Hard,
    label: QUEST_LEVEL_LABELS[QuestLevel.Hard],
  },
] as const;
