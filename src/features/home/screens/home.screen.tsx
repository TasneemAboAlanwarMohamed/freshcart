import ProductsCard from "../../products/components/ProductsCard";
import Banners from "../components/Banners";
import DealsBanners from "../components/DealsBanners";
import FeaturedProducts from "../components/FeaturedProducts";
import NewsLetter from "../components/NewsLetter";
import OurCategories from "../components/OurCategories";
import PromoBanner from "../components/PromoBanner";
import Slider from "../components/Slider";


export default function HomeScreen() {
  return <>

    <Slider/>
    <PromoBanner/>
    <OurCategories/>
    <DealsBanners/>
    <FeaturedProducts/>
    <NewsLetter/>
    <Banners/>

    </>
  
}
