import { QUEST_TYPES } from './const';

function QuestTypeFilter(): JSX.Element {
  return (
    <fieldset className="filter__section">
      <legend className="visually-hidden">Тематика</legend>
      <ul className="filter__list">
        {QUEST_TYPES.map((questType) => (
          <li className="filter__item" key={questType.value}>
            <input type="radio" name="type" id={questType.value} value={questType.value} defaultChecked={questType.value === 'all'} />
            <label className="filter__label" htmlFor={questType.value}>
              <svg className="filter__icon" width={questType.width} height="30" aria-hidden="true">
                <use xlinkHref={questType.icon}></use>
              </svg><span className="filter__label-text">{questType.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default QuestTypeFilter;
