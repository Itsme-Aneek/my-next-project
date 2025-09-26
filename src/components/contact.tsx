"use client";
import { FaArrowRightLong, FaSquareXTwitter } from "react-icons/fa6";
import styles from "../styles/Contact.module.scss";
import {
  FaLinkedin,
  FaFacebook,
  FaInstagramSquare,
  FaRegEnvelope,
} from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { SlLocationPin } from "react-icons/sl";

export default function Contact() {
  return (
    <div id="contact" className={styles.contactPage}>
      {/* Left Section - Contact Form */}
      <div className={styles.contactForm}>
        <h1>Contact us</h1>
        <p>
          We’re here to assist you! Reach out for inquiries, product details, or
          expert guidance. Contact us via phone, email, or visit our showroom.
          Experience seamless customer support and premium service today.
        </p>

        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="number" placeholder="Ph No." required />
          <textarea placeholder="Message" rows={5} required></textarea>

          <div className={styles.privacyContainer}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" /> I have read and accept the Privacy
              Policy
            </label>
            <button type="submit" className={styles.sendButton}>
              SEND <FaArrowRightLong className={styles.icon} />
            </button>
          </div>
        </form>
      </div>

      {/* Right Section - Google Map & Contact Info */}
      <div className={styles.rightSection}>
        <div className={styles.mapContainer}>
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160998701!2d72.74109728378793!3d19.08219783926067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b62df0800001%3A0x19fdfd273c5efb3b!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1647948945564!5m2!1sen!2sin"
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>

        <div className={styles.contactInfo}>
          <div className={styles.contact}>
            <p>
              <FiPhone /> +91 00000 00000
            </p>
            <p>
              <FaRegEnvelope /> loremipsum@gmail.com
            </p>
            <p>
              <SlLocationPin /> Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </p>
          </div>
          <div>
            <h5>SOCIAL MEDIA</h5>
            <div className={styles.socialIcons}>
              <FaInstagramSquare className={styles.icon} />
              <FaFacebook className={styles.icon} />
              <FaSquareXTwitter className={styles.icon} />
              <FaLinkedin className={styles.icon} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
