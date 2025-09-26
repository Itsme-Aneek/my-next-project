
import Image from "next/image";
import styles from "../styles/Footer.module.scss";
import { FaFacebook, FaInstagramSquare, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
		<>
			<footer className={styles.footer}>
				<Image
					className={styles.logo}
					src={"/assets/Logo-white.png"}
					alt="Logo"
					width={200}
					height={100}
				></Image>
				<div className={styles.container}>
					<ul>
						<h4>Links</h4>
						<li><a href="#home">Home</a></li>
						<li><a href="#about">About Us</a></li>
						<li><a href="#product">Product</a></li>
						<li><a href="#contact">Contact Us</a></li>
					</ul>
					<ul>
						<h4>Category</h4>
						<li>Pipes</li>
						<li>Water Tanks</li>
						<li>CP Fittings</li>
						<li>Bath Accessories</li>
					</ul>

					<div className={`${styles.rightside} col-md-6 `}>
						<h3>News in your email</h3>
						<input type="text" placeholder="@" />
						<button>SEND</button>
						<div className={styles.box}>
							<label className={styles.checkbox}>
								<input type="checkbox" /> I have read and accept
								the Privacy Policy
							</label>
						</div>

						<div className={styles.socialIcons}>
							<div>
								{" "}
								<FaInstagramSquare className={styles.icon} />
							</div>
							<div>
								<FaFacebook className={styles.icon} />
							</div>
							<div>
								<FaSquareXTwitter className={styles.icon} />
							</div>
							<div>
								<FaLinkedin className={styles.icon} />
							</div>
						</div>
					</div>
				</div>
			</footer>
			<div className={styles.company}>
				<div className={styles.line}></div>
				<div>
					<p>
						Copyright © 2025, Aquapram | All Rights Reserved | Made
						by Marko & Brando
					</p>
				</div>
			</div>
		</>
  );
}
