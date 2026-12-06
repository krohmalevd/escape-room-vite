import { useState } from 'react';
import { useAppSelector } from '../../hooks/use-redux';
import QuestFilters from '../../components/quest-filters/quest-filters';
import QuestList from '../../components/quest-list/quest-list';
import {
  getQuests,
  getIsQuestsLoading,
  getHasQuestsError,
} from '../../store/quest-process/selectors';
import {
  ALL_QUEST_TYPES,
  ANY_QUEST_LEVEL,
} from '../../const';
import {
  QuestTypeFilterValue,
  QuestLevelFilterValue,
} from '../../types/filter';
import { filterQuests } from '../../utils/filter-quests';

function MainPage(): JSX.Element {
  const quests = useAppSelector(getQuests);
  const isQuestsLoading = useAppSelector(getIsQuestsLoading);
  const hasQuestsError = useAppSelector(getHasQuestsError);

  const [selectedType, setSelectedType] =
    useState<QuestTypeFilterValue>(ALL_QUEST_TYPES);

  const [selectedLevel, setSelectedLevel] =
    useState<QuestLevelFilterValue>(ANY_QUEST_LEVEL);

  const filteredQuests = filterQuests(
    quests,
    selectedType,
    selectedLevel,
  );

  return (
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle page-content__subtitle">
            квесты в Санкт-Петербурге
          </h1>
          <h2 className="title title--size-m page-content__title">
            Выберите тематику
          </h2>
        </div>
        <div className="page-content__item">
          <QuestFilters
            selectedType={selectedType}
            selectedLevel={selectedLevel}
            onTypeChange={setSelectedType}
            onLevelChange={setSelectedLevel}
          />
        </div>
        <h2 className="title visually-hidden">
          Выберите квест
        </h2>
        {isQuestsLoading && <p>Загрузка квестов...</p>}
        {hasQuestsError && <p>Не удалось загрузить квесты</p>}

        {!isQuestsLoading && !hasQuestsError && (
          <QuestList quests={filteredQuests} />
        )}
      </div>
    </main>
  );
}

export default MainPage;
