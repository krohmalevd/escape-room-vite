import { useEffect } from 'react';
import { generatePath, Link, useParams } from 'react-router-dom';
import QuestTags from '../../components/quest-tags/quest-tags';
import {
  AppRoute,
  RequestStatus,
  QUEST_LEVEL_LABELS,
  QUEST_TYPE_LABELS,
} from '../../const';
import {
  useAppDispatch,
  useAppSelector,
} from '../../hooks/use-redux';
import { fetchQuestAction } from '../../store/api-actions';
import { getQuestDetails } from '../../store/quest-process/selectors';
import NotFoundPage from '../not-found-page/not-found-page';

function QuestPage(): JSX.Element {
  const { id } = useParams<'id'>();
  const dispatch = useAppDispatch();

  const { quest, status, questId } =
    useAppSelector(getQuestDetails);

  useEffect(() => {
    if (!id) {
      return;
    }

    const request = dispatch(fetchQuestAction(id));

    return () => {
      request.abort();
    };
  }, [dispatch, id]);

  if (!id) {
    return <NotFoundPage />;
  }

  if (
    questId !== id ||
    status === RequestStatus.Loading ||
    status === RequestStatus.Idle
  ) {
    return (
      <main className="page-content">
        <div className="container">
          <p>Загрузка квеста...</p>
        </div>
      </main>
    );
  }

  if (status === RequestStatus.NotFound) {
    return <NotFoundPage />;
  }

  if (status === RequestStatus.Error || !quest) {
    return (
      <main className="page-content">
        <div className="container">
          <p role="alert">Не удалось загрузить квест.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="decorated-page quest-page">
      <div
        className="decorated-page__decor"
        aria-hidden="true"
      >
        <picture>
          <source
            type="image/webp"
            srcSet={quest.coverImgWebp}
          />
          <img
            src={quest.coverImg}
            width="1366"
            height="768"
            alt=""
          />
        </picture>
      </div>

      <div className="container container--size-l">
        <div className="quest-page__content">
          <h1 className="title title--size-l title--uppercase quest-page__title">
            {quest.title}
          </h1>

          <p className="subtitle quest-page__subtitle">
            <span className="visually-hidden">Жанр:</span>
            {QUEST_TYPE_LABELS[quest.type]}
          </p>

          <QuestTags
            players={quest.peopleMinMax.join('–')}
            level={QUEST_LEVEL_LABELS[quest.level]}
            className="tags--size-l quest-page__tags"
          />

          <p className="quest-page__description">
            {quest.description}
          </p>

          <Link
            className="btn btn--accent btn--cta quest-page__btn"
            to={generatePath(AppRoute.Booking, { id })}
          >
            Забронировать
          </Link>
        </div>
      </div>
    </main>
  );
}

export default QuestPage;
