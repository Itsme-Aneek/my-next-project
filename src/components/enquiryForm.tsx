"use client";
import { useState } from "react";
import styles from "../styles/EnquiryForm.module.scss";
import { GoArrowRight } from "react-icons/go";
import { IoCallOutline } from "react-icons/io5";
import { SlLocationPin } from "react-icons/sl";
import { RxEnvelopeClosed } from "react-icons/rx";

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    lookingFor: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
  };

  return (
    <div id="enquirynow" className={styles.enquiryContainer}>
      <div className={styles.enquiryForm}>
        <h2 className={styles.title}>Enquiry Form</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.form}>
            <p>
              Hello! My name is
              <input
                type="text"
                name="name"
                placeholder=" type.."
                value={formData.name}
                onChange={handleChange}
              />
              , this is my email
              <input
                type="email"
                name="email"
                placeholder=" type.."
                value={formData.email}
                onChange={handleChange}
              />
            </p>
            <p>
              And my phone number
              <input
                type="tel"
                name="phone"
                placeholder=" type.."
                value={formData.phone}
                onChange={handleChange}
              />
            </p>
            <p>
              I am looking for
              <input
                name="lookingFor"
                placeholder=" type.."
                value={formData.lookingFor}
                onChange={handleChange}
              />
            </p>
          </div>

          <div className={`${styles.terms} row`}>
            <div className="col-6">
              <p>
                By clicking the button, you agree to discover market Terms of
                Use and Privacy Policy
              </p>
              <button type="submit">
                SUBMIT <GoArrowRight />
              </button>
            </div>
            <div className={`${styles.contactInfo} col-6`}>
              <p>
                <IoCallOutline className={styles.icon} /> +91 00000 00000{" "}
                <RxEnvelopeClosed className={styles.icon} />
                loremipsum@gmail.com
              </p>
              <p>
                <SlLocationPin className={styles.icon} /> Lorem ipsum dolor sit
                amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
