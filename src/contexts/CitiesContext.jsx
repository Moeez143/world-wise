import { createContext, useCallback, useContext, useReducer } from "react";
import sampleData from "../../data/cities.json";

const STORAGE_KEY = "worldwise:cities";
const CitiesContext = createContext();

function initialState() {
  let cities = sampleData.cities;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) cities = parsed;
    }
  } catch {
    // The bundled sample cities remain available if storage is unavailable.
  }

  return { cities, isLoading: false, currentCity: {}, error: "" };
}

function reducer(state, action) {
  switch (action.type) {
    case "city/loaded":
      return { ...state, currentCity: action.payload, error: "" };
    case "city/created":
      return {
        ...state,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
        error: "",
      };
    case "city/deleted":
      return {
        ...state,
        cities: state.cities.filter((city) => city.id !== action.payload),
        currentCity: {},
        error: "",
      };
    case "rejected":
      return { ...state, error: action.payload };
    default:
      throw new Error("Unknown action type");
  }
}

function CitiesProvider({ children }) {
  const [{ cities, isLoading, currentCity, error }, dispatch] = useReducer(
    reducer,
    undefined,
    initialState
  );

  const getCity = useCallback(
    (id) => {
      if (String(id) === String(currentCity.id)) return;

      const city = cities.find((item) => String(item.id) === String(id));
      if (city) dispatch({ type: "city/loaded", payload: city });
      else dispatch({ type: "rejected", payload: "City not found" });
    },
    [cities, currentCity.id]
  );

  function createCity(newCity) {
    try {
      const city = { ...newCity, id: crypto.randomUUID() };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...cities, city]));
      dispatch({ type: "city/created", payload: city });
      return true;
    } catch {
      dispatch({ type: "rejected", payload: "Could not save this city. Please try again." });
      return false;
    }
  }

  function deleteCity(id) {
    const remaining = cities.filter((city) => city.id !== id);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
      dispatch({ type: "city/deleted", payload: id });
      return true;
    } catch {
      dispatch({ type: "rejected", payload: "Could not delete this city. Please try again." });
      return false;
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        getCity,
        createCity,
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
  if (context === undefined)
    throw new Error("Cities Context used outside the CitiesProvider");
  return context;
}

export { CitiesProvider, useCities };
