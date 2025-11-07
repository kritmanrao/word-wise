import { Link } from "react-router-dom";

import styles from "./CityItem.module.css";
import twemoji from "twemoji";
import { useCities } from "../contexts/CityContext.jsx";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function CityItem({ city }) {
  const { currentCity, deleteCity } = useCities();
  const { emoji, date, cityName, id, position } = city;
  function handleDeleteCity(e) {
    e.preventDefault();
    deleteCity(id); 
  }

  return (
    <li>
      <Link
        className={`${styles.cityItem} ${
          id === currentCity.id && styles["cityItem--active"]
        } `}
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
      >
        <span
          className={styles.emoji}
          dangerouslySetInnerHTML={{ __html: twemoji.parse(emoji) }}
        />
        <h3 className={styles.name}> {cityName} </h3>
        <time className={styles.date}> ({formatDate(date)}) </time>
        <button className={styles.deleteBtn} onClick={handleDeleteCity}>
          {" "}
          &times;{" "}
        </button>
      </Link>
    </li>
  );
}
export default CityItem;
