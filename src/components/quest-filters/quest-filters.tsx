import QuestLevelFilter from '../quest-level-filter/quest-level-filter';
import QuestTypeFilter from '../quest-type-filter/quest-type-filter';

function QuestFilters(): JSX.Element {
  return (
    <form action="#" method="get" className="filter">
      <QuestTypeFilter />
      <QuestLevelFilter />
    </form>
  );
}

export default QuestFilters;
