import { QUEST_LEVELS } from './const';

function QuestLevelFilter(): JSX.Element {
  return (
    <fieldset className="filter__section">
      <legend className="visually-hidden">Сложность</legend>
      <ul className="filter__list">
        {QUEST_LEVELS.map((questLevel) => (
          <li className="filter__item" key={questLevel.value}>
            <input type="radio" name="level" id={questLevel.value} value={questLevel.value} defaultChecked={questLevel.value === 'any'} />
            <label className="filter__label" htmlFor={questLevel.value}>
              <span className="filter__label-text">{questLevel.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default QuestLevelFilter;
