import styles from "./section1.module.scss";

function Section1() {
  return (
    <div className={styles.section1}>
      <h1>
        Win Your Next Election
        <br />
        with Campaign Butler's
        <br />
        All-in-One Solution
      </h1>
      <p>
        From digital presence to boots on the ground, we deliver the tools,{" "}
        <br />
        technology, and expertise that modern campaigns need to connect <br />
        with voters and secure victory.
      </p>
      <p style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "2rem", marginBottom: 0 }}>
        Find Your Domain
        <input type="text" placeholder="Type Here" />
        <button className="button-outline">Search</button>
      </p>

      <div className={styles.buttonRow}>
        <button className="button-primary">Launch Your Campaign Today</button>
        <div className={styles.divider} />
        <div className={styles.buttonGroup}>
          <button className="button-noborder">See Our Pricing</button>
          <button className="button-noborder">Schedule a Demo</button>
        </div>
      </div>
      
    </div>
  );
}

export default Section1;
