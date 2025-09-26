import Image from "next/image";
import styles from "../styles/Catalogues.module.scss";
import { BsArrowUpRightCircle } from "react-icons/bs";

export default function Catalogue() {
	return (
		<div className={`row ${styles.catalogueContainer}`}>
			<div
				className={`col-md-6 d-flex justify-content-center align-items-center ${styles.imageWrap}`}
			>
				<Image
					src="/assets/catalogue.png"
					alt="Catalogue"
					height={200}
					width={200}
					className={styles.image}
				/>
			</div>
			<div className="col-md-6">
				<h1>
					Catalogues <BsArrowUpRightCircle className={styles.icon} />
				</h1>
				<p>
					Discover our extensive catalogues featuring premium bathroom
					accessories, ClCP fittings, durable pipes, and high-quality
					water tanks. Explore innovative designs, detailed
					specifications, and expert recommendations to create
					stylish, functional, and long-lasting spaces.
				</p>
			</div>
		</div>
	);
}
