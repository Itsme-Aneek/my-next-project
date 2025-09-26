"use client";
import { useRef, useState } from "react";
import styles from "../styles/Product.module.scss";
import { IoIosArrowDropleft, IoIosArrowDropright } from "react-icons/io";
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
    name: " 15 MM Concealed Stop Cock",
    details: " Upper Part (Suitable For)15 MM-Concealed Stop Cock",
    price: "₹449",
    image: "/assets/other (1).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 2,
    name: "Long Body with Wall Flange",
    details:
      "A sleek, simple design with a focus on clean lines and contemporary finishes.",
    price: "₹999",
    image: "/assets/other (2).png",
    colors: ["#EAE0AF", "#B8B8B8"],
  },
  {
    id: 3,
    name: "Angle Cock with Wall Flange",
    details:
      " Maintains a consistent water temperature to prevent scalding, ideal for families with children.",
    price: "₹899",
    image: "/assets/other (3).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 4,
    name: "Swan Neck",
    details:
      "Fitted directly onto the edge of the bathtub, commonly used in traditional and modern bathrooms.",
    price: "₹1949",
    image: "/assets/other (4).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 5,
    name: "Bath Tub Spout",
    details:
      "Operates hands-free using motion sensors, enhancing hygiene and convenience.",
    price: "₹1499",
    image: "/assets/other (5).png",
    colors: ["#EAE0AF", "#B8B8B8"],
  },
  {
    id: 6,
    name: "Swan Neck",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹1949",
    image: "/assets/other (6).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 7,
    name: "Bib Cock with Wall Flange",
    details:
      "Fitted directly onto the edge of the bathtub, commonly used in traditional and modern bathrooms.",
    price: "₹1299",
    image: "/assets/other (7).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 8,
    name: "Bib Cock with Wall Flange",
    details:
      " Fitted directly onto the edge of the bathtub, commonly used in traditional and modern bathrooms.",
    price: "₹1299",
    image: "/assets/other (8).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 9,
    name: "Angle Cock with Wall Flange",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹899",
    image: "/assets/other (9).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 10,
    name: "conceled Part-Wall Mounted Basin Mixer",
    details:
      "Uses lever handles for easy operation, suitable for modern or minimalist bathrooms.",
    price: "₹3199",
    image: "/assets/other (10).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 11,
    name: "40 MM Single Lever Diverter",
    details:
      " 40 MM Single Lever Diverter Exposed Part Kit For Operating Lever,Wall Flange & Button",
    price: "₹3099",
    image: "/assets/other (11).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 12,
    name: "2 in 1 Angle Cock with Wall Flange",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹1199",
    image: "/assets/other (12).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 13,
    name: "Sink Mixer Swan Neck",
    details:
      " A classic freestanding sink with a sleek, space-saving design, ideal for modern and traditional bathrooms",
    price: "₹3199",
    image: "/assets/other (13).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
  {
    id: 14,
    name: "Wall Mixer 2 in 1 with L Bend",
    details:
      "Ornate and classic, often featuring ceramic detailing and polished brass finishes.",
    price: "₹4499",
    image: "/assets/other (14).png",
    colors: ["#EAE0AF", "#B8B8B8"],
    bestSeller: true,
  },
];

export default function Scrollbar2() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen); // Toggle the modal state
  };

  return (
    <div className={styles.bodySection}>
      <div className={`${styles.productSection} row`}>
        <div className={`${styles.product}`}>
          <h2 className={styles.title}>Other Products</h2>
          <p className={styles.subtitle}>
            Explore our exclusive range of high-quality bathroom essentials,
            designed to bring luxury, comfort, and functionality to your space.
            Whether you’re upgrading your home or designing a new space, our
            collection offers the perfect balance of style, efficiency, and
            long-lasting performance. Discover innovation and sophistication in
            every detail.
          </p>
        </div>

        <div className={`col-6 ${styles.navigationControls}`}>
          <button className={styles.navButton} onClick={scrollLeft}>
            <IoIosArrowDropleft />
          </button>
          <button className={styles.navButton} onClick={scrollRight}>
            <IoIosArrowDropright />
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
      {isModalOpen && (
        <div className={styles.modalBackdrop}>
          <div className={styles.overlayContent}>
            <button className={styles.closeButton} onClick={toggleModal}>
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
