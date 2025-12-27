import { useState } from "react";
import { films as initialFilms } from "../../data/films";
import FilmCard from "../FilmCard/FilmCard";
import styles from "./FilmGrid.module.scss";

function FilmGrid() {
  const [films, setFilms] = useState(initialFilms);

  const toggleStatus = (id) => {
    setFilms((prev) =>
      prev.map((film) =>
        film.id === id
          ? {
              ...film,
              status: film.status === "Free" ? "Premium" : "Free",
            }
          : film
      )
    );
  };

  return (
    <div className={styles.grid}>
      {films.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          onToggleStatus={toggleStatus}
        />
      ))}
    </div>
  );
}

export default FilmGrid;

