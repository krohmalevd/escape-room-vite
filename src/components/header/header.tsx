import { Link, NavLink } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-redux';
import { logoutAction } from '../../store/api-actions';
import {
  getAuthorizationStatus,
  getSessionError,
  getIsLogoutLoading,
} from '../../store/user-process/selectors';

function Header(): JSX.Element {
  const dispatch = useAppDispatch();

  const authorizationStatus =
    useAppSelector(getAuthorizationStatus);

  const sessionError = useAppSelector(getSessionError);
  const isLogoutLoading = useAppSelector(getIsLogoutLoading);

  const isAuthorized =
    authorizationStatus === AuthorizationStatus.Auth;

  function handleLogoutClick() {
    dispatch(logoutAction());
  }

  return (
    <header className="header">
      <div className="container container--size-l">
        <Link
          className="logo header__logo"
          to={AppRoute.Root}
          aria-label="Перейти на главную"
        >
          <svg width="134" height="52" aria-hidden="true">
            <use xlinkHref="#logo" />
          </svg>
        </Link>

        <nav className="main-nav header__main-nav">
          <ul className="main-nav__list">
            <li className="main-nav__item">
              <NavLink className="link" to={AppRoute.Root}>
                Квесты
              </NavLink>
            </li>

            <li className="main-nav__item">
              <NavLink className="link" to={AppRoute.Contacts}>
                Контакты
              </NavLink>
            </li>
            {isAuthorized && (
              <li className="main-nav__item">
                <NavLink className="link" to={AppRoute.MyQuests}>
                  Мои бронирования
                </NavLink>
              </li>
            )}
          </ul>
        </nav>

        <div className="header__side-nav">
          {authorizationStatus !== AuthorizationStatus.Unknown && (
            isAuthorized ? (
              <button
                className="btn btn--accent header__side-item"
                type="button"
                onClick={handleLogoutClick}
                disabled={isLogoutLoading}
              >
                Выйти
              </button>
            ) : (
              <Link
                className="btn header__side-item header__login-btn"
                to={AppRoute.Login}
              >
                Вход
              </Link>
            )
          )}

          <a
            className="link header__side-item header__phone-link"
            href="tel:88001111111"
          >
            8 (000) 111-11-11
          </a>
        </div>
      </div>

      {sessionError && <p role="alert">{sessionError}</p>}
    </header>
  );
}

export default Header;
