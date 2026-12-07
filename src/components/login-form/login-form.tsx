import { useForm } from 'react-hook-form';
import { AuthData } from '../../types/user';
import { useAppDispatch } from '../../hooks/use-redux';
import { loginAction } from '../../store/api-actions';
import {
  EMAIL_PATTERN,
  PASSWORD_LETTER_PATTERN,
  PASSWORD_DIGIT_PATTERN,
  PasswordLength,
} from './const';

type LoginFormData = AuthData & {
  agreement: boolean;
};

function LoginForm(): JSX.Element {
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  async function handleFormSubmit({ email, password }: LoginFormData) {
    try {
      await dispatch(loginAction({ email, password })).unwrap();
    } catch {
      setError('root.server', {
        message: 'Не удалось выполнить вход',
      });
    }
  }

  return (
    <form
      className="login-form"
      onSubmit={(evt) => {
        void handleSubmit(handleFormSubmit)(evt);
      }}
      noValidate
    >
      <div className="login-form__inner-wrapper">
        <h1 className="title title--size-s login-form__title">
          Вход
        </h1>

        <div className="login-form__inputs">
          <div className="custom-input login-form__input">
            <label className="custom-input__label" htmlFor="email">
              E-mail
            </label>

            <input
              type="email"
              id="email"
              placeholder="Адрес электронной почты"
              {...register('email', {
                required: 'Укажите электронную почту',
                pattern: {
                  value: EMAIL_PATTERN,
                  message: 'Введите корректный email',
                },
              })}
            />

            {errors.email && (
              <span role="alert">{errors.email.message}</span>
            )}
          </div>

          <div className="custom-input login-form__input">
            <label className="custom-input__label" htmlFor="password">
              Пароль
            </label>

            <input
              type="password"
              id="password"
              placeholder="Пароль"
              {...register('password', {
                required: 'Введите пароль',
                minLength: {
                  value: PasswordLength.Min,
                  message: 'Минимум 3 символа',
                },
                maxLength: {
                  value: PasswordLength.Max,
                  message: 'Максимум 15 символов',
                },
                validate: (value) =>
                  (PASSWORD_LETTER_PATTERN.test(value) &&
                    PASSWORD_DIGIT_PATTERN.test(value)) ||
                  'Пароль должен содержать букву и цифру',
              })}
            />

            {errors.password && (
              <span role="alert">{errors.password.message}</span>
            )}
          </div>
        </div>

        {errors.root?.server && (
          <p role="alert">{errors.root.server.message}</p>
        )}

        <button
          className="btn btn--accent btn--general login-form__submit"
          type="submit"
          disabled={isSubmitting}
        >
          Войти
        </button>
      </div>

      <label className="custom-checkbox login-form__checkbox">
        <input
          type="checkbox"
          id="id-order-agreement"
          {...register('agreement', {
            required: 'Необходимо принять соглашение',
          })}
        />

        <span className="custom-checkbox__icon">
          <svg width="20" height="17" aria-hidden="true">
            <use xlinkHref="#icon-tick" />
          </svg>
        </span>

        <span className="custom-checkbox__label">
          Я&nbsp;согласен с&nbsp;
          <a
            className="link link--active-silver link--underlined"
            href="#"
          >
            правилами обработки персональных данных
          </a>
          &nbsp;и пользовательским соглашением
        </span>
      </label>

      {errors.agreement && (
        <p role="alert">{errors.agreement.message}</p>
      )}
    </form>
  );
}

export default LoginForm;
