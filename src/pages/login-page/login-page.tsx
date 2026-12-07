import { Navigate, useLocation } from 'react-router-dom';
import LoginForm from '../../components/login-form/login-form';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks/use-redux';
import { getAuthorizationStatus } from '../../store/user-process/selectors';

type LoginLocationState = {
  from?: string;
};

function LoginPage(): JSX.Element {
  const authorizationStatus =
    useAppSelector(getAuthorizationStatus);

  const location = useLocation();

  const locationState =
    location.state as LoginLocationState | null;

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <p>Проверка авторизации...</p>;
  }

  if (authorizationStatus === AuthorizationStatus.Auth) {
    return (
      <Navigate
        to={locationState?.from ?? AppRoute.Root}
        replace
      />
    );
  }

  return (
    <main className="decorated-page login">
      <div className="decorated-page__decor" aria-hidden="true">
        <picture>
          <source type="image/webp" srcSet="/img/content/maniac/maniac-size-m.webp, /img/content/maniac/maniac-size-m@2x.webp 2x" />
          <img src="/img/content/maniac/maniac-size-m.jpg" srcSet="/img/content/maniac/maniac-size-m@2x.jpg 2x" width="1366" height="768" alt="" />
        </picture>
      </div>
      <div className="container container--size-l">
        <div className="login__form">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
