import React from "react";
import styles from "./footer.module.scss";

function Footer() {
  const year = new Date().getFullYear();
  const socialIcons = [
    { alt: "Instagram", src: "/icon/instagram.png" },
    { alt: "Facebook", src: "/icon/facebook.png" },
    { alt: "YouTube", src: "/icon/youtube.png" },
    { alt: "X", src: "/icon/x.png" },
    { alt: "TikTok", src: "/icon/tiktok.png" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.left}>
          <h1>
            Ready to Launch Your <br />
            <span style={{ color: "#D42E4A" }}>Winning Campaign?</span>
          </h1>
          <h2 style={{ marginTop: "32px" }}>
            Get started today with Campaign Butler and receive:
          </h2>
          <ul className={styles.bulletList}>
            <li>
              <span className={styles.bulletIcon}>►</span>
              <strong>Same-day</strong> domain and email setup
            </li>
            <li>
              <span className={styles.bulletIcon}>►</span>
              <strong>Professional</strong> website within 72 hours
            </li>
            <li>
              <span className={styles.bulletIcon}>►</span>
              <strong>Dedicated</strong> campaign strategist
            </li>
            <li>
              <span className={styles.bulletIcon}>►</span>
              <strong>Complete</strong> onboarding and training
            </li>
          </ul>
        </div>
        <div className={styles.right}>
          <input className={styles.input} type="text" placeholder="First Name" />
          <input className={styles.input} type="text" placeholder="Last Name" />
          <input className={styles.input} type="text" placeholder="Email" />
          <input className={styles.input} type="text" placeholder="Phone Number (optional)" />
          <label className={styles.checkboxLabel}>
            <input type="checkbox" className={styles.checkbox} />
            I agree to receive text messages from Campaign Butler. By checking this box and providing your phone number, <span style={{ color: "#D42E4A" }}>Read more...</span>
          </label>
          <button className={styles.launchButton}>
            Launch My Campaign <span style={{ marginLeft: 8 }}>↗</span>
          </button>
        </div>
      </div>
      <div className={styles.visibilitySection}>
        <img
          src="/images/section-footer.png"
          alt="Footer Illustration"
          className={styles.visibilityImage}
        />
        <div className={styles.visibilityContent}>
          <h2>Visibility Starts Here. Victory Follows.</h2>
          <p>
            Don't leave your campaign success to chance. Partner with the experts
            who understand what it takes to win in today's complex political
            landscape.
          </p>
          <button className={styles.launchButton}>
            Get Started Today <span style={{ marginLeft: 8 }}>↗</span>
          </button>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <div className={styles.footerGrid}>
          <div className={styles.footerLogo}>
            <img src="/logo.png" alt="Campaign Butler Logo" />
            <p>
              Win Your Next Election with Campaign Butler's <br />
              All-in-One Solution
            </p>
          </div>
          <div className={styles.footerLinks}>
            <a>Privacy Policy</a>
            <a>Terms & Conditions</a>
            <a>Contact Us</a>
          </div>
          <div className={styles.footerLinks}>
            <a>Support Center</a>
            <a>Campaign Resources</a>
            <a>Blog</a>
          </div>
          <button
            className={styles.backToTop}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to Top"
          >
            <img src="icon/arrow-up.png" alt="Back to Top" />
          </button>
        </div>
        <hr className={styles.footerDivider} />
        <div className={styles.footerCopyrightRow}>
          <p className={styles.copyright}>
            &copy; {year} Campaign Butler. All Rights Reserved.
          </p>
          <div className={styles.socials}>
            {socialIcons.map((icon) => (
              <img
                key={icon.alt}
                src={icon.src}
                alt={icon.alt}
                className={styles.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
