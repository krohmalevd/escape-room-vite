import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppRoute } from '../../const';
import Layout from '../layout/layout';
import MainPage from '../../pages/main-page/main-page';
import QuestPage from '../../pages/quest-page/quest-page';
import ContactsPage from '../../pages/contacts-page/contacts-page';
import LoginPage from '../../pages/login-page/login-page';
import BookingPage from '../../pages/booking-page/booking-page';
import MyQuestsPage from '../../pages/my-quests-page/my-quests-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';
import PrivateRoute from '../private-route/private-route';

function App(): JSX.Element {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route
              path={AppRoute.Root}
              element={<MainPage />}
            />
            <Route
              path={AppRoute.Quest}
              element={<QuestPage />}
            />
            <Route
              path={AppRoute.Contacts}
              element={<ContactsPage />}
            />
            <Route
              path={AppRoute.Login}
              element={<LoginPage />}
            />
            <Route element={<PrivateRoute />}>
              <Route
                path={AppRoute.Booking}
                element={<BookingPage />}
              />
              <Route
                path={AppRoute.MyQuests}
                element={<MyQuestsPage />}
              />
            </Route>
            <Route
              path={AppRoute.NotFound}
              element={<NotFoundPage />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
