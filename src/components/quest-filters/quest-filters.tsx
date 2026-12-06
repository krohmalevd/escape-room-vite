import {
  QuestTypeFilterValue,
  QuestLevelFilterValue,
} from '../../types/filter';
import FilterSection from '../filter-section/filter-section';
import { QUEST_TYPES, QUEST_LEVELS } from './const';

type QuestFiltersProps = {
  selectedType: QuestTypeFilterValue;
  selectedLevel: QuestLevelFilterValue;
  onTypeChange: (value: QuestTypeFilterValue) => void;
  onLevelChange: (value: QuestLevelFilterValue) => void;
};

function QuestFilters({
  selectedType,
  selectedLevel,
  onTypeChange,
  onLevelChange,
}: QuestFiltersProps): JSX.Element {
  return (
    <form
      className="filter"
      onSubmit={(evt) => evt.preventDefault()}
    >
      <FilterSection
        title="Тематика"
        name="type"
        options={QUEST_TYPES}
        selectedValue={selectedType}
        onChange={onTypeChange}
      />

      <FilterSection
        title="Сложность"
        name="level"
        options={QUEST_LEVELS}
        selectedValue={selectedLevel}
        onChange={onLevelChange}
      />
    </form>
  );
}

export default QuestFilters;
