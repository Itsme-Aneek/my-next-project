"use client";
import { useRef, useState } from "react";
import styles from "../styles/Scrollbar.module.scss";
import { TfiArrowCircleLeft, TfiArrowCircleRight } from "react-icons/tfi";
import Link from "next/link";
import EnquiryForm from "./enquiryForm";

interface Product {
  id: number;
  name: string;
  details: string;
  price: string;
  image: string;
  colors: string[];
  bestSeller?: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "Long Body with Wall Flange",
    details:
      " Maintains a consistent water temperature to prevent scalding, ideal for families with children.",
    price: "₹999",
    image: "/assets/tap1.png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 2,
    name: "2 in 1 Bib Cock with Wall Flange",
    details:
      "A simple spout-only tap that fills the bathtub without any handles or extra features.",
    price: "₹1099",
    image: "/assets/tap (2).png",
    colors: ["#EAE0AF", "#B8B8B8"],
  },
  {
    id: 3,
    name: "Angle Cock with Wall Flange",
    details:
      "Fills the bathtub through the overflow outlet, eliminating the need for a visible spout.",
    price: "₹949",
    image: "/assets/tap (3).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 4,
    name: 'Single Lever Basin Mixer 12" ',
    details:
      "Mounted on the wall with a concealed tank, saving space and providing a modern look.",
    price: "₹5599",
    image: "/assets/tap (4).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 5,
    name: "Flexible Sink covck Dual flow",
    details: "SQUARE - Over countertop vitreous china basin-tap",
    price: "₹2799",
    image: "/assets/tap (5).png",
    colors: ["#EAE0AF", "#B8B8B8"],
  },
  {
    id: 6,
    name: "Diverter upper Part 40 MM",
    details:
      " A classic wall-hanging tap , space-saving design, ideal for modern and traditional bathrooms",
    price: "₹1599",
    image: "/assets/tap (6).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 7,
    name: "40 MM Single Lever Diverter ",
    details:
      "40 MM Single Lever Diverter Exposed Part Kit For Operating Lever,Wall Flange & Button",
    price: "₹3099",
    image: "/assets/tap (7).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 8,
    name: "Bib Cock with Wall Flange",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹1199",
    image: "/assets/tap (8).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 9,
    name: "Wall Mounted Basin Mixer",
    details:
      " A classic freestanding sink tap with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹4599",
    image: "/assets/tap (9).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 10,
    name: " Sink cock Wall Mounted",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹1399",
    image: "/assets/tap (10).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 11,
    name: "Pedestal Basin",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹1422",
    image: "/assets/tap (11).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 12,
    name: "Angle Cock with Wall Flange",
    details:
      " A classic wall hanging ideal for modern and traditional bathrooms",
    price: "₹699",
    image: "/assets/tap (12).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 13,
    name: "Wall Mixer 3 in 1 with L Bend",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹5499",
    image: "/assets/tap (13).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
];

export default function Scrollbar() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false); // Modal state

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  }; // Function to open the modal

  // Function to close the modal
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen); // Toggle the modal state
  };
  return (
    <div className={styles.bodySection}>
      <div className={`${styles.productSection} row`}>
        <div className={`${styles.product} col-6`}>
          <h2 className={styles.title}>Our Premium Collection</h2>
          <p className={styles.subtitle}>
            Elevate your bathroom with our exclusive range of high-quality
            products, crafted for sophistication, durability, and functionality.
            From sleek basins and luxurious tubs to advanced fittings and
            stylish commodes, every piece is designed to enhance comfort and
            aesthetics. Our collection seamlessly blends modern innovation with
            timeless elegance, ensuring a perfect balance of style and
            practicality.
          </p>
        </div>

        <div className={`col-6 ${styles.navigationControls}`}>
          <button className={styles.navButton} onClick={scrollLeft}>
            <TfiArrowCircleLeft />
          </button>
          <button className={styles.navButton} onClick={scrollRight}>
            <TfiArrowCircleRight />
          </button>
        </div>

        <div className={styles.productContainer} ref={scrollRef}>
          {products.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                {product.bestSeller && (
                  <span className={styles.bestSeller}>BEST SELLER</span>
                )}
                <div className={styles.product_image}>
                  <img src={product.image} alt={product.name} />
                </div>

                {/* Color Options */}
                <div className={styles.colorOptions}>
                  {product.colors.map((color, index) => (
                    <span
                      key={index}
                      className={styles.colorCircle}
                      style={{ backgroundColor: color }}
                    ></span>
                  ))}
                </div>
              </div>

              {/* Name and Details Outside the Image */}
              <div className={styles.productDetails}>
                <div className={styles.productName_price}>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.price}>{product.price}</p>
                </div>
                <div className={styles.productDet}>
                  <p className={styles.productDesc}>{product.details}</p>
                  <button className={styles.enquireText} onClick={toggleModal}>
                    {isModalOpen ? "Close Form" : "Enquire now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalContent}>
            <button className={styles.closeButton} onClick={closeModal}>
              Close X
            </button>
            {/* Render the EnquireNow component inside the modal */}
            <EnquiryForm />
          </div>
        </div>
      )}
    </div>
  );
}
