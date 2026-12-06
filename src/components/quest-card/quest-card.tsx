import { generatePath, Link } from 'react-router-dom';
import { AppRoute, QUEST_LEVEL_LABELS } from '../../const';
import QuestTags from '../quest-tags/quest-tags';
import { Quest } from '../../types/quest';
import { ReactNode } from 'react';

type QuestCardProps = {
  quest: Pick<
    Quest,
    'id' | 'title' | 'previewImg' | 'previewImgWebp' | 'level'
  >;
  players: number | string;
  info?: ReactNode;
  children?: ReactNode;
}

function QuestCard({
  quest,
  players,
  info,
  children,
}: QuestCardProps): JSX.Element {
  return (
    <div className="quest-card">
      <div className="quest-card__img">
        <picture>
          <source
            type="image/webp"
            srcSet={quest.previewImgWebp}
          />
          <img
            src={quest.previewImg}
            srcSet={quest.previewImgWebp}
            width="344"
            height="232"
            alt={quest.title}
          />
        </picture>
      </div>
      <div className="quest-card__content">
        <div className="quest-card__info-wrapper">
          <Link
            className="quest-card__link"
            to={generatePath(AppRoute.Quest, { id: quest.id })}
          >
            {quest.title}
          </Link>

          {info}
        </div>
        <QuestTags
          players={players}
          level={QUEST_LEVEL_LABELS[quest.level]}
          className='quest-card__tags'
        />

        {children}
      </div>
    </div>
  );
}

export default QuestCard;
