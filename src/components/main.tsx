"use client";
import Image from "next/image";
import styles from "../styles/Main.module.scss";
import { IoIosArrowRoundForward, IoIosSearch } from "react-icons/io";
import { useState } from "react";
import EnquiryForm from "./enquiryForm";

export default function Main() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };
  return (
    <>
      <div id="home" className={styles.mainContainer}>
        {/* Main Content Section */}
        <div className="row">
          <div className={`${styles.sidetext} col-md-6 col-12`}>
            <h1 className={styles.text}>
              Your Key to <span className={styles.textHighlight}>Luxury</span>
            </h1>

            <p>
              Step into a world where elegance meets functionality. Our premium
              bathroom ware collection is designed to transform your space into
              a sanctuary of comfort and sophistication.
            </p>

            <div className={styles.inputWrapper}>
              <p className={styles.enquire}>ENQUIRE NOW</p>

              <div className="arrowicon">
                <IoIosArrowRoundForward
                  className={styles.arrowIcon}
                  onClick={toggleModal}
                />
              </div>
            </div>
          </div>

          <div className={`${styles.image} col-md-6 col-12`}>
            <Image
              src="/assets/main.png"
              alt="Main"
              width={600}
              height={400}
              className={styles.img}
            />
          </div>
        </div>

        {/* Modal (Overlay Form) */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={toggleModal}>
            <div
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.closeButton} onClick={toggleModal}>
                X
              </button>
              <EnquiryForm />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
