import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { RequestStatus } from '../../const';
import { MapPoint } from '../../types/map';
import {
  useAppDispatch,
  useAppSelector,
} from '../../hooks/use-redux';
import {
  fetchQuestAction,
  fetchBookingPlacesAction,
} from '../../store/api-actions';
import { getQuestDetails } from '../../store/quest-process/selectors';
import {
  getBookingPlaces,
  getBookingPlacesStatus,
  getBookingQuestId,
} from '../../store/booking-process/selectors';
import Map from '../../components/map/map';
import BookingForm from '../../components/booking-form/booking-form';
import NotFoundPage from '../not-found-page/not-found-page';

function BookingPage(): JSX.Element {
  const { id } = useParams<'id'>();
  const dispatch = useAppDispatch();

  const {
    quest,
    status: questStatus,
    questId,
  } = useAppSelector(getQuestDetails);

  const places = useAppSelector(getBookingPlaces);
  const placesStatus = useAppSelector(getBookingPlacesStatus);
  const bookingQuestId = useAppSelector(getBookingQuestId);

  const [selectedPlaceId, setSelectedPlaceId] =
    useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    setSelectedPlaceId(null);

    const questRequest = dispatch(fetchQuestAction(id));
    const placesRequest = dispatch(fetchBookingPlacesAction(id));

    return () => {
      questRequest.abort();
      placesRequest.abort();
    };
  }, [dispatch, id]);

  const points = useMemo<MapPoint[]>(
    () => places.map((place) => ({
      id: place.id,
      coordinates: place.location.coords,
    })),
    [places],
  );

  const selectedPlace =
    places.find((place) => place.id === selectedPlaceId) ??
    places[0];

  if (!id) {
    return <NotFoundPage />;
  }

  if (
    questId === id &&
    questStatus === RequestStatus.NotFound
  ) {
    return <NotFoundPage />;
  }

  if (
    questId !== id ||
    bookingQuestId !== id ||
    questStatus === RequestStatus.Loading ||
    questStatus === RequestStatus.Idle ||
    placesStatus === RequestStatus.Loading ||
    placesStatus === RequestStatus.Idle
  ) {
    return (
      <main className="page-content">
        <div className="container">
          <p>Загрузка информации о бронировании...</p>
        </div>
      </main>
    );
  }

  if (
    questStatus === RequestStatus.Error ||
    placesStatus === RequestStatus.Error ||
    !quest
  ) {
    return (
      <main className="page-content">
        <div className="container">
          <p role="alert">
            Не удалось загрузить информацию о бронировании.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="page-content decorated-page">
      <div
        className="decorated-page__decor"
        aria-hidden="true"
      >
        <picture>
          <source
            type="image/webp"
            srcSet="/img/content/maniac/maniac-bg-size-m.webp, /img/content/maniac/maniac-bg-size-m@2x.webp 2x"
          />
          <img
            src="/img/content/maniac/maniac-bg-size-m.jpg"
            srcSet="/img/content/maniac/maniac-bg-size-m@2x.jpg 2x"
            width="1366"
            height="1959"
            alt=""
          />
        </picture>
      </div>

      <div className="container container--size-s">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle subtitle--size-l page-content__subtitle">
            Бронирование квеста
          </h1>

          <p className="title title--size-m title--uppercase page-content__title">
            {quest.title}
          </p>
        </div>

        {selectedPlace ? (
          <>
            <div className="page-content__item">
              <div className="booking-map">
                <Map
                  points={points}
                  selectedId={selectedPlace.id}
                  onPointClick={setSelectedPlaceId}
                />

                <p className="booking-map__address">
                  Вы выбрали: {selectedPlace.location.address}
                </p>
              </div>
            </div>

            <BookingForm
              quest={quest}
              place={selectedPlace}
            />
          </>
        ) : (
          <p>Нет доступных мест для бронирования.</p>
        )}
      </div>
    </main>
  );
}

export default BookingPage;
