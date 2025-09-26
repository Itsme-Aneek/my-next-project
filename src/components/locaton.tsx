"use client";

import styles from "../styles/location.module.scss";

export default function Location() {
  return (
    <div className={styles.locationPage}>
      {/* Centered Text */}
      <h1 className={styles.title}>Location</h1>

      {/* Google Maps Iframe */}
      <iframe
        className={styles.map}
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83937400674!2d77.06889752412516!3d28.527582006217485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1db5273fcb2d%3A0x1e2b6e8ec04a6762!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1610960620295!5m2!1sen!2sin"
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
}
 