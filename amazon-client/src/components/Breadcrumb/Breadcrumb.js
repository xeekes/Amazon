import { Link, useLocation } from "react-router-dom";
import styles from "./Breadcrumb.module.scss";
import { Home } from "../../iconComponents/index"; // Adjust the import based on your icon structure
export default function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const capitalize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, " ");

  return (
    <div className={`container`}>
      <nav className={styles.breadcrumb}>
        <Link to="/" className={styles.link}>
          <Home className={styles.icon} />
        </Link>

        {pathnames.map((segment, index) => {
          const to = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return (
            <span key={to}>
              <span className={styles.separator}> / </span>
              {isLast ? (
                <span className={styles.current}>{capitalize(segment)}</span>
              ) : (
                <Link to={to} className={styles.link}>
                  {capitalize(segment)}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
