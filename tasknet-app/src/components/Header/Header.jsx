import styles from "./Header.module.scss";

function Header() {
  return (
    <header className={styles.headerCard}>
      <h1>The most pupolar movies</h1>
      <p>List of 10 most pupolar movies</p>
    </header>
  );
}

export default Header;

