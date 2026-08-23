import Hero from "../../components/layout/Header/Hero";
import CategoryGrid from "../../components/Category/CategoryGrid";
import FeaturedCollection from "../../components/Featured/FeaturedCollection";
import BrandValues from "../../components/Brand/BrandValues";
import Newsletter from "../../components/Newsletter/Newsletter";
import NewArrivals from "../NewArrivals";

function Home() {
  return (
    <main className="m-0 p-0">
      <Hero />

      <NewArrivals />

      <CategoryGrid />

      <FeaturedCollection />

      <BrandValues />

      <Newsletter />
    </main>
  );
}

export default Home;
