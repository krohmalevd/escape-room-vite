import { useEffect } from 'react';
import { RequestStatus } from '../../const';
import {
  useAppDispatch,
  useAppSelector,
} from '../../hooks/use-redux';
import { fetchReservationsAction } from '../../store/api-actions';
import {
  getReservations,
  getReservationsStatus,
} from '../../store/booking-process/selectors';
import BookingList from '../../components/booking-list/booking-list';
import PageBackground from '../../components/page-background/page-background';

function MyQuestsPage(): JSX.Element {
  const dispatch = useAppDispatch();

  const reservations = useAppSelector(getReservations);
  const status = useAppSelector(getReservationsStatus);

  useEffect(() => {
    const request = dispatch(fetchReservationsAction());

    return () => {
      request.abort();
    };
  }, [dispatch]);

  return (
    <main className="page-content decorated-page">
      <PageBackground />

      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="title title--size-m page-content__title">
            Мои бронирования
          </h1>
        </div>

        {(status === RequestStatus.Loading ||
          status === RequestStatus.Idle) && (
          <p>Загрузка бронирований...</p>
        )}

        {status === RequestStatus.Error && (
          <p role="alert">
            Не удалось загрузить бронирования.
          </p>
        )}

        {status === RequestStatus.Success && (
          <BookingList reservations={reservations} />
        )}
      </div>
    </main>
  );
}

export default MyQuestsPage;
