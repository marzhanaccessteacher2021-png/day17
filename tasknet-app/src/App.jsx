import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import FilmGrid from "./components/FilmGrid/FilmGrid";
import styles from "./App.module.scss";

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <div className={styles.layout}>
        <Sidebar />
        <FilmGrid />
      </div>
    </div>
  );
}

export default App;

