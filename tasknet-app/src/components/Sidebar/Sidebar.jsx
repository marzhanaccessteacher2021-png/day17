import styles from "./Sidebar.module.scss";

function Sidebar() {
  return (
    <aside className={styles.sidebarCard}>
      <h2>Menu</h2>
      <ul>
        <li>Cast</li>
        <li>Behind the scenes</li>
        <li>Trailers</li>
        <li>Interviews</li>
      </ul>
    </aside>
  );
}

export default Sidebar;

