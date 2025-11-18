import styles from "./header.module.scss";

function Header() {
  return (
    <header className={styles.header}>
      <a href="/">
        <img
          src="/logo.png"
          alt="Campaign Butler Logo"
          className={styles.logo}
        />
      </a>
      <nav className={styles.nav}>
        <a className="button">Services</a>
        <a className="button">Pricing</a>
        <a className="button">Quick Start</a>
        <a className="button">Support</a>
        <a className="button">Blog</a>
        <a className="button-primary">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
