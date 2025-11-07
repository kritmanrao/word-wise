import CityItem from "./CityItem";
import style from "./CityList.module.css";
import Spinner from "./Spinner";
import Message from "./Message";
import { useCities } from "../contexts/CityContext";
import { useState } from "react";

function CityList() {
  const [isOpen, setIsOpen] = useState(-1);
  const { isLoading, cities } = useCities();
  if (isLoading) {
    return <Spinner />;
  }

  if (!cities.length)
    return <Message message=" add ur first city by checking on map" />;

  return (
    <ul className={style.cityList}>
      {cities.map((city) => (
        <CityItem city={city} key={city.id} />
      ))}
    </ul>
  );
}

export default CityList;
