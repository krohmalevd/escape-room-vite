import classNames from 'classnames';

type QuestTagsProps = {
  minPlayers: number;
  maxPlayers: number;
  level: string;
  className?: string;
};

function QuestTags({
  minPlayers,
  maxPlayers,
  level,
  className,
}: QuestTagsProps): JSX.Element {
  return (
    <ul className={classNames('tags', className)}>
      <li className="tags__item">
        <svg width="11" height="14" aria-hidden="true">
          <use xlinkHref="#icon-person" />
        </svg>
        {minPlayers}–{maxPlayers}&nbsp;чел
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
