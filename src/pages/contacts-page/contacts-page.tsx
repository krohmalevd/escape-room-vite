import ContactsInfo from '../../components/contacts-info/contacts-info';
import Map from '../../components/map/map';
import PageBackground from '../../components/page-background/page-background';
import { CONTACT_POINTS } from './const';

function ContactsPage(): JSX.Element {
  return (
    <main className="page-content decorated-page">
      <PageBackground />

      <div className="container">
        <div className="page-content__title-wrapper page-content__title-wrapper--underlined">
          <p className="subtitle page-content__subtitle">
            квесты в Санкт-Петербурге
          </p>
          <h1 className="title title--size-m page-content__title">
            Контакты
          </h1>
        </div>

        <div className="contacts">
          <ContactsInfo />

          <div className="contacts__map">
            <Map
              points={CONTACT_POINTS}
              selectedId={CONTACT_POINTS[0].id}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactsPage;
