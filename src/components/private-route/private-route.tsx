import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks/use-redux';
import { getAuthorizationStatus } from '../../store/user-process/selectors';

function PrivateRoute(): JSX.Element {
  const authorizationStatus =
    useAppSelector(getAuthorizationStatus);

  const location = useLocation();

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <p>Проверка авторизации...</p>;
  }

  if (authorizationStatus === AuthorizationStatus.NoAuth) {
    return (
      <Navigate
        to={AppRoute.Login}
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return <Outlet />;
}

export default PrivateRoute;
