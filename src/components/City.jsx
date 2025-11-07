import { Link, useParams, useSearchParams } from "react-router-dom";
import styles from "./City.module.css";
import twemoji from "twemoji";
import { useCities } from "../contexts/CityContext.jsx";
import { useEffect } from "react";
import Spinner from "./Spinner.jsx";
import ButtonBack from "./ButtonBack.jsx"; 

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  const { currentCity, getCity, isLoading } = useCities();
  const { id } = useParams();

  useEffect(
    function () {
      getCity(id);
    },
    [id]
  );
  const {
    cityName = "",
    emoji = "",
    date = "",
    notes = "",
  } = currentCity || {};

  const [searchParam, setSearchParam] = useSearchParams();

  const lat = searchParam.get("lat");
  const lng = searchParam.get("lng");

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6>City name</h6>
        <h3>
          <span 
            dangerouslySetInnerHTML={{ __html: twemoji.parse(emoji) || "" }}
          />{" "}
          {cityName}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>You went to {cityName} on</h6>
        <p>{formatDate(date || null)}</p>
      </div>

      {notes && (
        <div className={styles.row}>
          <h6>Your notes</h6>
          <p>{notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Learn more</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div className={styles.buttons}> 
        <ButtonBack />
      </div>
    </div>
  );
}

export default City;
