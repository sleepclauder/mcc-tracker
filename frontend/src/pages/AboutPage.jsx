import { Link } from 'react-router-dom';
import { ArrowLeft } from '../components/Icons';
import { MCC_LABELS, MCC_ICONS } from '../utils/mcc';
import { version } from '../../package.json';

const STEPS = [
  { title: 'Найдите магазин на карте', text: 'Цвет и значок маркера показывают категорию (MCC), за которую голосуют чаще всего.' },
  { title: 'Проверьте MCC перед покупкой', text: 'Откройте карточку магазина: там видно последний MCC, самый популярный за 30 дней и у каких банков он попадает в кешбэк-категорию.' },
  { title: 'Подтвердите после покупки', text: 'Посмотрите MCC в деталях операции в приложении банка и проголосуйте — так данные остаются актуальными для всех.' },
  { title: 'Добавьте свои карты', text: 'В настройках профиля укажите карты и категории кешбэка на месяц — карта подскажет, какой картой выгоднее платить.' },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={15} /> На карту
      </Link>

      <h2>О проекте <span>Чек<span style={{ color: '#e53935' }}>Бэк</span></span></h2>
      <p className="about-lead">
        Народная карта MCC-кодов магазинов. Помогает заранее понять, в какую категорию
        банк засчитает покупку, и выбрать карту с максимальным кешбэком.
      </p>

      <section className="about-section">
        <h3>Зачем это нужно</h3>
        <p>
          Банки начисляют повышенный кешбэк по категориям: «Супермаркеты», «Аптеки», «АЗС» и т.д.
          Категорию определяет не вывеска, а <strong>MCC</strong> (Merchant Category Code) — четырёхзначный
          код, который присваивается терминалу магазина. Он не всегда очевиден: аптека внутри
          гипермаркета может пробивать покупки как «Продукты», а кафе на заправке — как «АЗС».
        </p>
        <p>
          ЧекБэк собирает реальные MCC от пользователей, чтобы вы узнали код до оплаты, а не из выписки.
        </p>
      </section>

      <section className="about-section">
        <h3>Как пользоваться</h3>
        <ol className="about-steps">
          {STEPS.map(s => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section">
        <h3>Категории на карте</h3>
        <div className="about-categories">
          {Object.entries(MCC_LABELS).map(([mcc, label]) => (
            <span key={mcc} className="mcc-chip">
              {MCC_ICONS[mcc] ?? '🏷'} {label} <span className="about-mcc-code">{mcc}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h3>Откуда данные</h3>
        <p>
          Точки на карте — из OpenStreetMap и справочника 2GIS, MCC — из голосов пользователей.
          Данные краудсорсинговые: магазин может сменить банк-эквайер и код, поэтому ориентируйтесь
          на свежие голоса и всегда сверяйтесь с правилами своего банка.
        </p>
      </section>

      <p className="about-version">Версия {version}</p>
    </div>
  );
}
