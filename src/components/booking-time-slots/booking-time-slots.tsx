import { UseFormRegisterReturn } from 'react-hook-form';
import {
  BookingDate,
  BOOKING_DATE_LABELS,
} from '../../const';
import { TimeSlot } from '../../types/booking';
import BookingTimeSlot from '../booking-time-slot/booking-time-slot';

type BookingTimeSlotsProps = {
  date: BookingDate;
  slots: TimeSlot[];
  registration: UseFormRegisterReturn<'slot'>;
};

function BookingTimeSlots({
  date,
  slots,
  registration,
}: BookingTimeSlotsProps): JSX.Element {
  return (
    <fieldset className="booking-form__date-section">
      <legend className="booking-form__date-title">
        {BOOKING_DATE_LABELS[date]}
      </legend>

      <div className="booking-form__date-inner-wrapper">
        {slots.map((slot) => (
          <BookingTimeSlot
            key={slot.time}
            date={date}
            slot={slot}
            registration={registration}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default BookingTimeSlots;
