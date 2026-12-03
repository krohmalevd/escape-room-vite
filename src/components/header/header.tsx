import { Link, NavLink } from 'react-router-dom';
import { AppRoute } from '../../const';

function Header(): JSX.Element {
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
          </ul>
        </nav>

        <div className="header__side-nav">
          <Link
            className="btn header__side-item header__login-btn"
            to={AppRoute.Login}
          >
            Вход
          </Link>

          <a
            className="link header__side-item header__phone-link"
            href="tel:88001111111"
          >
            8 (000) 111-11-11
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
