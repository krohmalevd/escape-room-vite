import { Quest } from '../../types/quest';
import QuestCard from '../quest-card/quest-card';

type QuestListProps = {
  quests: Quest[];
};

function QuestList({ quests }: QuestListProps): JSX.Element {
  if (quests.length === 0) {
    return (
      <p>По выбранным фильтрам квесты не найдены.</p>
    );
  }

  return (
    <div className="cards-grid">
      {quests.map((quest) => (
        <QuestCard
          key={quest.id}
          quest={quest}
          players={quest.peopleMinMax.join('–')}
        />
      ))}
    </div>
  );
}

export default QuestList;
