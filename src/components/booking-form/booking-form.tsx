import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AppRoute, BookingDate } from '../../const';
import { QuestDetails } from '../../types/quest';
import {
  BookingFormData,
  BookingPlace,
} from '../../types/booking';
import { useAppDispatch } from '../../hooks/use-redux';
import { createReservationAction } from '../../store/api-actions';
import BookingTimeSlots from '../booking-time-slots/booking-time-slots';
import {
  NameLength,
  PHONE_PATTERN
} from './const';
import { formatPhone } from '../../utils/format-phone';
import AgreementCheckbox from '../agreement-checkbox/agreement-checkbox';

type BookingFormProps = {
  quest: QuestDetails;
  place: BookingPlace;
};

function BookingForm({
  quest,
  place,
}: BookingFormProps): JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [minPeople, maxPeople] = quest.peopleMinMax;

  const {
    control,
    register,
    handleSubmit,
    resetField,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    defaultValues: {
      slot: '',
      phone: '',
      withChildren: false,
      agreement: false,
    },
  });

  useEffect(() => {
    resetField('slot');
  }, [place.id, resetField]);

  const slotRegistration = register('slot', {
    required: 'Выберите дату и время',
    validate: (value) => {
      const [date, time] = value.split('-');

      if (
        date !== BookingDate.Today &&
        date !== BookingDate.Tomorrow
      ) {
        return 'Выберите дату и время';
      }

      return place.slots[date].some(
        (slot) => slot.time === time && slot.isAvailable,
      ) || 'Выбранное время недоступно';
    },
  });

  async function handleFormSubmit(formData: BookingFormData) {
    const [date, time] = formData.slot.split('-');

    if (
      date !== BookingDate.Today &&
      date !== BookingDate.Tomorrow
    ) {
      return;
    }

    try {
      await dispatch(createReservationAction({
        questId: quest.id,
        data: {
          placeId: place.id,
          date,
          time,
          contactPerson: formData.contactPerson.trim(),
          phone: formData.phone.replace(/\D/g, ''),
          peopleCount: formData.peopleCount,
          withChildren: formData.withChildren,
        },
      })).unwrap();

      navigate(AppRoute.MyQuests);
    } catch {
      setError('root.server', {
        message: 'Не удалось забронировать квест',
      });
    }
  }

  return (
    <form
      className="booking-form"
      onSubmit={(evt) => {
        void handleSubmit(handleFormSubmit)(evt);
      }}
      noValidate
    >
      <fieldset className="booking-form__section">
        <legend className="visually-hidden">
          Выбор даты и времени
        </legend>

        <BookingTimeSlots
          date={BookingDate.Today}
          slots={place.slots.today}
          registration={slotRegistration}
        />

        <BookingTimeSlots
          date={BookingDate.Tomorrow}
          slots={place.slots.tomorrow}
          registration={slotRegistration}
        />

        {errors.slot && (
          <p role="alert">{errors.slot.message}</p>
        )}
      </fieldset>

      <fieldset className="booking-form__section">
        <legend className="visually-hidden">
          Контактная информация
        </legend>

        <div className="custom-input booking-form__input">
          <label
            className="custom-input__label"
            htmlFor="name"
          >
            Ваше имя
          </label>

          <input
            type="text"
            id="name"
            placeholder="Имя"
            aria-invalid={!!errors.contactPerson}
            {...register('contactPerson', {
              required: 'Укажите ваше имя',
              minLength: {
                value: NameLength.Min,
                message: 'Введите имя',
              },
              maxLength: {
                value: NameLength.Max,
                message: 'Максимум 15 символов',
              },
              validate: (value) =>
                value.trim().length > 0 || 'Введите имя',
            })}
          />

          {errors.contactPerson && (
            <span role="alert">
              {errors.contactPerson.message}
            </span>
          )}
        </div>

        <div className="custom-input booking-form__input">
          <label
            className="custom-input__label"
            htmlFor="tel"
          >
            Контактный телефон
          </label>

          <Controller
            name="phone"
            control={control}
            rules={{
              required: 'Укажите номер телефона',
              pattern: {
                value: PHONE_PATTERN,
                message: 'Введите номер телефона полностью',
              },
            }}
            render={({ field }) => (
              <input
                {...field}
                type="tel"
                id="tel"
                placeholder="+7 (000) 000-00-00"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                onChange={(evt) =>
                  field.onChange(formatPhone(evt.target.value))}
              />
            )}
          />

          {errors.phone && (
            <span role="alert">
              {errors.phone.message}
            </span>
          )}
        </div>

        <div className="custom-input booking-form__input">
          <label
            className="custom-input__label"
            htmlFor="person"
          >
            Количество участников
          </label>

          <input
            type="number"
            id="person"
            min={minPeople}
            max={maxPeople}
            placeholder="Количество участников"
            aria-invalid={!!errors.peopleCount}
            {...register('peopleCount', {
              required: 'Укажите количество участников',
              valueAsNumber: true,
              min: {
                value: minPeople,
                message: `Минимум участников: ${minPeople}`,
              },
              max: {
                value: maxPeople,
                message: `Максимум участников: ${maxPeople}`,
              },
              validate: (value) =>
                Number.isInteger(value) || 'Введите целое число',
            })}
          />

          {errors.peopleCount && (
            <span role="alert">
              {errors.peopleCount.message}
            </span>
          )}
        </div>

        <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--children">
          <input
            type="checkbox"
            id="children"
            {...register('withChildren')}
          />

          <span className="custom-checkbox__icon">
            <svg width="20" height="17" aria-hidden="true">
              <use xlinkHref="#icon-tick" />
            </svg>
          </span>

          <span className="custom-checkbox__label">
            Со&nbsp;мной будут дети
          </span>
        </label>
      </fieldset>

      {errors.root?.server && (
        <p role="alert">{errors.root.server.message}</p>
      )}

      <button
        className="btn btn--accent btn--cta booking-form__submit"
        type="submit"
        disabled={isSubmitting}
      >
        Забронировать
      </button>

      <AgreementCheckbox
        className="booking-form__checkbox booking-form__checkbox--agreement"
        registration={register('agreement', {
          required: 'Необходимо принять соглашение',
        })}
        error={errors.agreement?.message}
      />
    </form>
  );
}

export default BookingForm;
