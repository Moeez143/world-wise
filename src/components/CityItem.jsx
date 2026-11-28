import { Link } from "react-router-dom";
import styles from "./CityItem.module.css";
import { useCities } from "../contexts/CitiesContext";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

function CityItem({ city }) {
  const { currentCity, deleteCity } = useCities();
  const { cityName, emoji, date, id, position } = city;

  return (
    <li
      className={`${styles.cityItem} ${
        id === currentCity.id ? styles["cityItem--active"] : ""
      }`}
    >
      <Link
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
        className={styles.cityLink}
      >
        <span className={styles.emoji}>{emoji}</span>
        <h3 className={styles.name} title={cityName}>{cityName}</h3>
        <time className={styles.date} dateTime={date}>
          {formatDate(date)}
        </time>
      </Link>
      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => deleteCity(id)}
        aria-label={`Delete ${cityName}`}
      >
        &times;
      </button>
    </li>
  );
}

export default CityItem;