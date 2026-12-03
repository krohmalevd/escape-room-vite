import { generatePath, Link } from 'react-router-dom';
import { AppRoute } from '../../const';
import QuestTags from '../quest-tags/quest-tags';

function QuestCard(): JSX.Element {
  return (
    <div className="quest-card">
      <div className="quest-card__img">
        <picture>
          <source type="image/webp" srcSet="/img/content/crypt/crypt-size-s.webp, /img/content/crypt/crypt-size-s@2x.webp 2x" />
          <img src="/img/content/crypt/crypt-size-s.jpg" srcSet="/img/content/crypt/crypt-size-s@2x.jpg 2x" width="344" height="232" alt="Мужчина в клетке в подземелье." />
        </picture>
      </div>
      <div className="quest-card__content">
        <div className="quest-card__info-wrapper">
          <Link className="quest-card__link" to={generatePath(AppRoute.Quest, { id: '1' })}>Склеп</Link>
        </div>
        <QuestTags minPlayers={2} maxPlayers={5} level='Сложный' className='quest-card__tags'/>
      </div>
    </div>
  );
}

export default QuestCard;
