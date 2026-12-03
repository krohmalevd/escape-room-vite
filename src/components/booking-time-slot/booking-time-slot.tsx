type BookingTimeSlotProps = {
  id: string;
  time: string;
  isAvailable: boolean;
};

function BookingTimeSlot({
  id,
  time,
  isAvailable,
}: BookingTimeSlotProps): JSX.Element {
  return (
    <label className="custom-radio booking-form__date">
      <input
        type="radio"
        id={id}
        name="date"
        value={id}
        disabled={!isAvailable}
        required
      />
      <span className="custom-radio__label">
        {time}
      </span>
    </label>
  );
}

export default BookingTimeSlot;
