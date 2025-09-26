import Image from "next/image";
import styles from "../styles/Option.module.scss";
import { FaArrowRightLong } from "react-icons/fa6";

interface Product {
	id: number;
	name: string;
	details: string;
	image: string;
}

const products: Product[] = [
	{
		id: 1,
		name: "Bath Accessories",
		details:
			"Stylish, high-quality essentials that enhance comfort, functionality, and luxury in your bathroom space.",
		image: "/assets/card1.png",
	},
	{
		id: 2,
		name: "ClCP Fittings",
		details:
			" Corrosion-resistant, durable fittings ensuring leak-proof, efficient plumbing for long-lasting performance in residential and commercial applications.",
		image: "/assets/card2.png",
	},
	{
		id: 3,
		name: "Pipes",
		details:
			" Strong, high-performance pipes designed for smooth water flow, durability, and efficient plumbing solutions in all environments.",
		image: "/assets/card3.png",
	},
	{
		id: 4,
		name: "Water Tank",
		details:
			"Sturdy, high-capacity water storage solutions providing clean, safe, and reliable water supply for residential and industrial needs.",
		image: "/assets/card4.png",
	},
];

export default function ItemCard() {
	return (
		<div id="product" className={styles.grid}>
			{products.map((product) => (
				<div key={product.id} className={styles.card}>
					<Image
						src={product.image}
						alt={product.name}
						width={300}
						height={200}
						className={styles.productImage}
					/>
					<div className={`${styles.Overlay} row`}>
						<div className={`${styles.textOpt} col-6`}>
							<h3 className={styles.name}>{product.name}</h3>
							<p className={styles.details}>{product.details}</p>
						</div>
						<div className={`${styles.buttonOpt} col-6`}>
							<button className={styles.button}>
								SEE MORE <FaArrowRightLong />{" "}
							</button>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
