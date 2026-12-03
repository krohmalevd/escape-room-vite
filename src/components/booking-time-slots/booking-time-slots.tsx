import BookingTimeSlot from '../booking-time-slot/booking-time-slot';

type TimeSlot = {
  id: string;
  time: string;
  isAvailable: boolean;
};

type BookingTimeSlotsProps = {
  title: string;
  slots: TimeSlot[];
};

function BookingTimeSlots({
  title,
  slots,
}: BookingTimeSlotsProps): JSX.Element {
  return (
    <fieldset className="booking-form__date-section">
      <legend className="booking-form__date-title">
        {title}
      </legend>

      <div className="booking-form__date-inner-wrapper">
        {slots.map((slot) => (
          <BookingTimeSlot
            key={slot.id}
            id={slot.id}
            time={slot.time}
            isAvailable={slot.isAvailable}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default BookingTimeSlots;
