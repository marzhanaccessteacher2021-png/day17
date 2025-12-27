import styles from "./FilmCard.module.scss";

function FilmCard({ film, onToggleStatus }) {
  return (
    <div className={styles.card}>
      <img src={film.img} alt={film.title} />

      <h3>{film.title}</h3>
      <p>Year: {film.year} | Rating: {film.rating}</p>

      <p className={styles.description}>{film.description}</p>

      {/* STATUS TOGGLE */}
      <div className={styles.toggleRow}>
        <span className={film.status === "Free" ? styles.free : styles.premium}>
          {film.status}
        </span>

        <label className={styles.switch}>
          <input
            type="checkbox"
            checked={film.status === "Premium"}
            onChange={() => onToggleStatus(film.id)}
          />
          <span className={styles.slider}></span>
        </label>
      </div>

      <button className={styles.button}>Watch</button>
    </div>
  );
}

export default FilmCard;






