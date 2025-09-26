import Catalogue from "@/components/catalogues";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Main from "@/components/main";
import MainPoster from "@/components/mainPoster";
import Navbar from "@/components/navbar";
import ItemCard from "@/components/options";
import Scrollbar2 from "@/components/product";
import Scrollbar from "@/components/scrollbar";

export default function HomePage() {
	return (
		<>
			<Navbar />
			<Main />
			<MainPoster />
			<ItemCard />
			<Scrollbar />
			<Scrollbar2 />
			<Catalogue />
			<Contact />
			<Footer />
		</>
	);
}
