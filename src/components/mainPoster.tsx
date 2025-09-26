import Image from "next/image";
import styles from "../styles/MainPoster.module.scss";
import { BsArrowUpRightCircle } from "react-icons/bs";

export default function MainPoster() {
  return (
		<>
			<div id="about" className={styles.posterContainer}>
				<Image
					src="/assets/main2.png"
					alt="Main Poster"
					layout="fill"
					objectFit="cover"
					className={styles.backgroundImage}
				/>

				<div className={`${styles.overlayContent} container`}>
					<div className={`${styles.mainText} row`}>
						<h1 className={`${styles.heading} col-md-6`}>
							Indulge in Luxury: Our Finest Bath Creations
						</h1>
						<p className={`${styles.text} col-md-6`}>
							Our high-quality fixtures, stylish accessories, and
							innovative solutions bring sophistication and
							functionality to your space. Whether you’re looking
							for opulent bathtubs, designer faucets, or statement
							vanity pieces, we provide the perfect blend of
							aesthetics and durability. Elevate your everyday
							routine and indulge in the finest
							craftsmanship—because true luxury begins in the
							details.
						</p>
					</div>
					<div className={`${styles.imageSection} row `}>
						<div className={`${styles.productImage} col-md-2`}>
							{" "}
							<Image
								src="/assets/ps1.png"
								alt="Product 1"
								width={120}
								height={120}
								className={`${styles.productImage1}`}
							/>
						</div>
						<div className={`${styles.productImage} col-md-4`}>
							<Image
								src="/assets/ps2.png"
								alt="Product 2"
								width={170}
								height={170}
								className={`${styles.productImage2}`}
							/>
						</div>
					</div>
					<div className={`${styles.leftSection}`}>
						<h3>
							Aquapram Lifestyle <BsArrowUpRightCircle />
						</h3>
						<p>
							Our premium bathroom ware collection is designed to
							transform your space into a sanctuary of comfort and
							sophistication. Crafted with precision and the
							finest materials, our products blend modern
							aesthetics with timeless luxury. Indulge in
							unparalleled quality and redefine your everyday
							routine with the touch of luxury you deserve.
						</p>
					</div>

					<div className={styles.leftHeading}>
						<h2>Upgrade Your Space</h2>
						<h3>Live the Ultimate Life</h3>
					</div>
					<div className={`${styles.lastSection} row`}>
						<div className={`${styles.floatingText} col-md-4`}>
							<h3 className={`${styles.header}`}>
								Aquapram Lifestyle
								<BsArrowUpRightCircle />
							</h3>
							<p className={`${styles.para}`}>
								Crafted with precision and the finest materials,
								our products blend modern aesthetics with
								timeless luxury. Whether you’re looking for
								sleek faucets, lavish bathtubs, or stylish
								accessories, every piece is curated to elevate
								your bathing experience
							</p>
						</div>
						<div className={`${styles.floatingImages} col-md-6`}>
							<div className={`${styles.productImg}  col-md-6`}>
								<Image
									src="/assets/ps3.png"
									alt="Product 3"
									width={150}
									height={150}
									className={`${styles.productImg1}`}
								/>
							</div>
							<div className={`${styles.productImg} col-md-6`}>
								<Image
									src="/assets/ps4.png"
									alt="Product 4"
									width={120}
									height={120}
									className={`${styles.productImg2}`}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
  );
}
