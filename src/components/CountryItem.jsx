import styles from "./CountryItem.module.css";

function CountryItem({ country }) {
  return (
    <li className={styles.countryItem}>
      <span>{country.emoji}</span>
      <span title={country.country}>{country.country}</span>
    </li>
  );
}

export default CountryItem;
