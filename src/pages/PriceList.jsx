import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import PriceListHero from "../pagesections/priceList/PriceListHero";
import PriceListAbout from "../pagesections/priceList/PriceListAbout";
import PriceListDetails from "../pagesections/priceList/PriceListDetails";
import WeddingPreEvents from "../pagesections/priceList/WeddingPreEvents";
import VideoPackages from "../pagesections/priceList/VideoPackages";
import PriceListContact from "../pagesections/priceList/PriceListContact";

export default function PriceList() {
  return (
    <>
      <PriceListHero />
      <PriceListAbout />
      <PriceListDetails />
      <VideoPackages />
      <WeddingPreEvents />
      <PriceListContact />
    </>
  );
}
