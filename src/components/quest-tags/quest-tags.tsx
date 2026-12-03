import classNames from 'classnames';

type QuestTagsProps = {
  players: number | string;
  level: string;
  className?: string;
};

function QuestTags({
  players,
  level,
  className,
}: QuestTagsProps): JSX.Element {
  return (
    <ul className={classNames('tags', className)}>
      <li className="tags__item">
        <svg width="11" height="14" aria-hidden="true">
          <use xlinkHref="#icon-person" />
        </svg>
        {players}&nbsp;чел
      </li>

      <li className="tags__item">
        <svg width="14" height="14" aria-hidden="true">
          <use xlinkHref="#icon-level" />
        </svg>
        {level}
      </li>
    </ul>
  );
}

export default QuestTags;
