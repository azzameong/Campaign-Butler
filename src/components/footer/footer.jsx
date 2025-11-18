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
      <div>
        <img src="/logo.png" alt="Campaign Butler Logo" className={styles.logo} />
        <span>
          Win Your Next Election with Campaign Butler's <br />
          All-in-One Solution
        </span>
      </div>
      <div>
        <a>Privacy Policy</a>
        <a>Terms of Condition</a>
        <a>Contact Us</a>
      </div>
      <div>
        <a>Support Center</a>
        <a>Campaign Resources</a>
        <a>Blog</a>
      </div>

      <span className={styles.copyright}>
        &copy; {year} Campaign Butler. All Rights Reserved.
      </span>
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
    </footer>
  );
}

export default Footer;
