import { useAppSelector } from '../../hooks/use-redux';
import QuestFilters from '../../components/quest-filters/quest-filters';
import QuestList from '../../components/quest-list/quest-list';
import {
  getQuests,
  getIsQuestsLoading,
  getHasQuestsError,
} from '../../store/quest-process/selectors';

function MainPage(): JSX.Element {
  const quests = useAppSelector(getQuests);
  const isQuestsLoading = useAppSelector(getIsQuestsLoading);
  const hasQuestsError = useAppSelector(getHasQuestsError);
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
          <QuestFilters />
        </div>
        <h2 className="title visually-hidden">
          Выберите квест
        </h2>
        {isQuestsLoading && <p>Загрузка квестов...</p>}
        {hasQuestsError && <p>Не удалось загрузить квесты</p>}

        {!isQuestsLoading && !hasQuestsError && (
          <QuestList quests={quests} />
        )}
      </div>
    </main>
  );
}

export default MainPage;
