import { useState } from 'react';
import { BOOKING_DATE_LABELS } from '../../const';
import { Reservation } from '../../types/booking';
import { useAppDispatch } from '../../hooks/use-redux';
import { deleteReservationAction } from '../../store/api-actions';
import QuestCard from '../quest-card/quest-card';

type BookingCardProps = {
  reservation: Reservation;
};

function BookingCard({
  reservation,
}: BookingCardProps): JSX.Element {
  const dispatch = useAppDispatch();

  const [isDeleting, setIsDeleting] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleCancelClick() {
    setIsDeleting(true);
    setHasError(false);

    try {
      await dispatch(
        deleteReservationAction(reservation.id),
      ).unwrap();
    } catch {
      setHasError(true);
      setIsDeleting(false);
    }
  }

  return (
    <QuestCard
      quest={reservation.quest}
      players={reservation.peopleCount}
      info={
        <span className="quest-card__info">
          [
          {BOOKING_DATE_LABELS[reservation.date].toLowerCase()},
          {' '}
          {reservation.time}.
          {' '}
          {reservation.location.address}
          ]
        </span>
      }
    >
      <button
        className="btn btn--accent btn--secondary quest-card__btn"
        type="button"
        disabled={isDeleting}
        onClick={() => {
          void handleCancelClick();
        }}
      >
        Отменить
      </button>

      {hasError && (
        <p role="alert">
          Не удалось отменить бронирование.
        </p>
      )}
    </QuestCard>
  );
}

export default BookingCard;
