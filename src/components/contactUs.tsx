"use client";

import Image from "next/image";
import { CiSearch } from "react-icons/ci";
import { IoIosMenu } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
import styles from "../styles/ContactUs.module.scss";

export default function ContactUs() {
  return (
    <>
      {/* Background Image */}
      <div className={styles.imageContainer}>
        <Image
          src="/assets/contactus.png"
          alt="contact"
          width={1200}
          height={600}
          className={styles.backgroundImage}
        />
      </div>

      {/* Overlay Content */}
      <div className={styles.overlay}>
        <div className={`${styles.container} `}>
          <div className="row align-items-center">
            {/* Logo */}
            <div className={`${styles.logoo} col-6 d-flex`}>
              <Image
                src="/assets/Logo-white.png"
                alt="contact"
                width={150}
                height={150}
                className={styles.logo}
              />
            </div>

            {/* Search & Menu */}
            <div className={`${styles.search} col-6 d-flex`}>
              <div className={styles.searchBox}>
                <CiSearch className={styles.icon} />
                <div className={styles.box}>
                  <input
                    type="text"
                    placeholder="Find Your Product"
                    className={styles.text}
                  />
                  <div className={styles.arrow}>
                    <FaArrowRightLong className={styles.arrowicon} />
                  </div>
                </div>
              </div>
              <button className={styles.menuButton}>
                Enquire Now | Menu <IoIosMenu />
              </button>
            </div>
          </div>
        </div>

        {/* Contact Us Text */}
        <div className={styles.contactText}>
          <h1>Contact Us</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            dictum augue at dictum convallis.
          </p>
        </div>
      </div>
    </>
  );
}
