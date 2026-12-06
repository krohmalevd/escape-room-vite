import { ALL_QUEST_TYPES, ANY_QUEST_LEVEL } from '../const';
import { Quest } from '../types/quest';
import {
  QuestTypeFilterValue,
  QuestLevelFilterValue,
} from '../types/filter';

export function filterQuests(
  quests: Quest[],
  selectedType: QuestTypeFilterValue,
  selectedLevel: QuestLevelFilterValue,
): Quest[] {
  return quests.filter((quest) => {
    const matchesType =
      selectedType === ALL_QUEST_TYPES ||
      quest.type === selectedType;

    const matchesLevel =
      selectedLevel === ANY_QUEST_LEVEL ||
      quest.level === selectedLevel;

    return matchesType && matchesLevel;
  });
}
