import CountryItem from "./CountryItem";
import style from "./CountryList.module.css";
import Spinner from "./Spinner";
import Message from "./Message";
import { useCities } from "../contexts/CityContext";

function CountryList() {
  const { isLoading, cities } = useCities();

  if (isLoading) {
    return <Spinner />;
  }

  if (!cities.length)
    return <Message message=" add ur first Coutry by cicking on map" />;

  const countries = Array.from(
    new Map(
      cities.map((c) => [c.country, { country: c.country, emoji: c.emoji }])
    ).values()
  );
  return (
    <ul className={style.countryList}>
      {countries.map((country) => (
        <CountryItem country={country} key={country.country} />
      ))}
    </ul>
  );
}

export default CountryList;
