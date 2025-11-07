import { createContext, useContext, useEffect, useReducer } from "react";

const BASE_URI = "http://localhost:4000";

const CitiesContext = createContext();

const initialState = {
  isLoading: false,
  cities: [],
  currentCity: {},
  error: null,
};

function reducer(state, action) {
  if (!action) return;
  switch (action.type) {
    case "status":
      return { ...state, isLoading: action.payload };
    case "cities/loaded":
      return { ...state, cities: action.payload, isLoading: false };
    case "cities/deleted":
      return { ...state, cities: action.payload, isLoading: false };
    case "city/loaded":
      return { ...state, cities: action.payload, isLoading: false };
    case "cities/created":
      return {
        ...state,
        cities: [...state.cities, action.payload],
        isLoading: false,
        currentCity: action.payload,
      };
    case "rejected":
      return { ...state, error: action.payload, isLoading: false };
    case "city/created":
      return { ...state, currentCity: action.payload, isLoading: false };
    default:
      throw new Error("incorrect action type in cityContext");
  }
}

function CitiesProvider({ children }) {
  const [{ isLoading, cities, currentCity, error }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(function () {
    dispatch({ type: "status", payload: true });

    async function fetchCities() {
      try {
        dispatch({ type: "status", payload: true });
        // setIsLoading(true);
        const res = await fetch(BASE_URI + "/cities");
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
        // cities/loaded(data);
      } catch (e) {
        dispatch({
          type: "rejected",
          payload: "error in loading all cities from server city",
        });
        console.log(e);
      }
    }
    fetchCities();
  }, []);

  async function getCity(id) {
    if (Number(id) === currentCity.id) return;

    dispatch({ type: "status", payload: true });

    try {
      dispatch({ type: "status", payload: true });
      // setIsLoading(true);
      const res = await fetch(`${BASE_URI}/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "city/created", payload: data });
    } catch (e) {
      dispatch({ type: "rejected", payload: "error in getting current city" });
      console.log(e);
    }
  }
  async function createCity(newCity) {
    dispatch({ type: "status", payload: true });

    try {
      dispatch({ type: "status", payload: true });

      await fetch(`${BASE_URI}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "application/json",
        },
      });

      dispatch({ type: "cities/created", payload: newCity });
    } catch (e) {
      dispatch({ type: "rejected", payload: "error in creating new city" });
      console.log(e);
    }
  }
  async function deleteCity(id) {
    dispatch({ type: "status", payload: true });
    try {
      dispatch({ type: "status", payload: true });
      await fetch(`${BASE_URI}/cities/${id}`, {
        method: "DELETE",
      });

      dispatch({
        type: "cities/deleted",
        payload: cities.filter((city) => city.id !== id),
      });
    } catch (e) {
      dispatch({ type: "rejected", payload: "error in deleting city" });
      console.log(e);
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        isLoading,
        cities,
        currentCity,
        getCity,
        onAddCity: createCity,
        deleteCity,
        error,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);

  if (context === undefined) {
    throw new Error("CitiesContext are used out side the Context Provider.");
  }
  return context;
}

export { CitiesProvider, useCities };
