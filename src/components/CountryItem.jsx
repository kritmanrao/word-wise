import styles from "./CountryItem.module.css";
import twemoji from "twemoji";

function CountryItem({ country }) {
  return (
    <li className={styles.countryItem} style={{ height: "70px" }}>
      <span
        className={styles.emoji}
        dangerouslySetInnerHTML={{ __html: twemoji.parse(country.emoji) }}
      />

      <span>{country.country}</span>
    </li>
  );
}

export default CountryItem;
