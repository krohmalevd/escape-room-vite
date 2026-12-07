import { UseFormRegisterReturn } from 'react-hook-form';
import { BookingDate } from '../../const';
import { TimeSlot } from '../../types/booking';

type BookingTimeSlotProps = {
  date: BookingDate;
  slot: TimeSlot;
  registration: UseFormRegisterReturn<'slot'>;
};

function BookingTimeSlot({
  date,
  slot,
  registration,
}: BookingTimeSlotProps): JSX.Element {
  const id = `${date}-${slot.time}`;

  return (
    <label className="custom-radio booking-form__date">
      <input
        type="radio"
        id={id}
        value={id}
        disabled={!slot.isAvailable}
        {...registration}
      />

      <span className="custom-radio__label">
        {slot.time}
      </span>
    </label>
  );
}

export default BookingTimeSlot;
