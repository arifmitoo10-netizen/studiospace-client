import HeroSlider from "@/components/HeroSlider";
import { Categories, FeaturedStudios, HostGuarantee, HowBookingWorks } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedStudios />
      <Categories />
      <HowBookingWorks />
      <HostGuarantee />
    </>
  );
}
