import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFoundPage(): JSX.Element {
  return (
    <main className="page-content decorated-page">
      <div className="container">
        <h1>Страница не найдена</h1>
        <Link to={AppRoute.Root}>
          Вернуться на главную
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
