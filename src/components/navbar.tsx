"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/Navbar.module.scss";
import { IoIosArrowForward, IoIosMenu, IoMdClose } from "react-icons/io";
import { LuPhone } from "react-icons/lu";
import { CiMail } from "react-icons/ci";
import { SlLocationPin } from "react-icons/sl";
import {
  FaFacebook,
  FaLinkedin,
  FaSquareInstagram,
  FaSquareXTwitter,
} from "react-icons/fa6";
import EnquiryForm from "./enquiryForm";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen); // Toggle the modal state
  };
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsProductsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !(menuRef.current as HTMLElement).contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
        setIsProductsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      setIsVisible(currentScrollPos <= prevScrollPos);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <nav
      className={`${styles.navbar} ${
        isVisible ? styles.visible : styles.hidden
      }`}
      ref={menuRef}
    >
      <div className={styles.navContainer}>
        {/* Logo */}
        <div className={styles.logo}>
          <Image src="/assets/logo.png" alt="Logo" width={150} height={50} />
        </div>

        {/* Enquire & Menu Button */}
        <div className={styles.actionBox}>
          {/* Enquire Button */}
          <button className={styles.enquireText} onClick={toggleModal}>
            {isModalOpen ? "Close X" : "Enquire now"}
          </button>

          <span className={styles.divider}>|</span>
          <button className={styles.menuToggle} onClick={toggleMenu}>
            {isMenuOpen ? "Close" : "Menu"}
            {isMenuOpen ? (
              <IoMdClose className={styles.menuIcon} />
            ) : (
              <IoIosMenu className={styles.menuIcon} />
            )}
          </button>
        </div>
      </div>
      {isModalOpen && (
        <div className={styles.modalBackdrop}>
          <div className={styles.overlayContent}>
            <button className={styles.closeButton} onClick={toggleModal}>
              Close X
            </button>
            <EnquiryForm />
          </div>
        </div>
      )}
      {/* Collapsible Menu */}
      <div
        className={`${styles.menu} ${isMenuOpen ? styles.showMenu : ""} ${
          isProductsOpen ? styles.expandedMenu : ""
        }`}
      >
        {" "}
        <div className={`${styles.menuContent} row`}>
          {/* Left Side - Image */}
          <div className={`${styles.menuImage} col-md-6`}>
            <Image
              src="/assets/navbar.png"
              alt="Menu Image"
              width={350}
              height={250}
            />
          </div>

          {/* Right Side - Menu Options */}
          <div className={`${styles.menuOptions} col-md-6`}>
            {isProductsOpen ? (
              // Products View
              <div className={styles.productsView}>
                <button
                  onClick={() => setIsProductsOpen(false)}
                  className={styles.backButton}
                >
                  ← Back
                </button>
                <h2 className={styles.productTitle}>Product</h2>
                <ul className={styles.productList}>
                  <li>
                    <a href="#product">All Products</a>
                  </li>
                  <li>Pipes</li>
                  <li>Water Tanks</li>
                  <li>CP Fittings (Chrome Plated)</li>
                  <li>Bath Accessories</li>
                </ul>
              </div>
            ) : (
              <ul className={styles.navLinks}>
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <button
                    onClick={() => setIsProductsOpen(true)}
                    className={styles.menuItem}
                  >
                    Products <IoIosArrowForward />
                  </button>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            )}
            <div className={styles.footer}>
              <p>
                <LuPhone /> +91 00000 00000 <CiMail /> loremipsum@gmail.com
              </p>
              <p>
                <SlLocationPin /> Lorem ipsum dolor sit amet, consectetur
                adipiscing elit.
              </p>
              <div className={styles.socialIcons}>
                <span>
                  <FaSquareInstagram />
                </span>
                <span>
                  <FaFacebook />
                </span>
                <span>
                  <FaSquareXTwitter />
                </span>
                <span>
                  <FaLinkedin />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
