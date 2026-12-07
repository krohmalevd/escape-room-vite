import { Reservation } from '../../types/booking';
import BookingCard from '../booking-card/booking-card';

type BookingListProps = {
  reservations: Reservation[];
};

function BookingList({
  reservations,
}: BookingListProps): JSX.Element {
  if (reservations.length === 0) {
    return <p>У вас пока нет забронированных квестов.</p>;
  }

  return (
    <div className="cards-grid">
      {reservations.map((reservation) => (
        <BookingCard
          key={reservation.id}
          reservation={reservation}
        />
      ))}
    </div>
  );
}

export default BookingList;
