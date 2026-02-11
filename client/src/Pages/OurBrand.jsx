import BrandBanner from "../assets/images/banner/BRAND.webp";
import pk from "../assets/images/brand/pk.webp";

import Banner from "../Components/banner/Banner";
import SectionBanner from "../Components/banner/sectionBanner";

const OurBrand = () => {
  return (
    <div className="flex flex-col items-center bg-gray-50 pb-10">
      {/* Photo Holder */}
      <Banner img={BrandBanner} alt="Our Brand Section" />

      {/* Main Content */}
      <div className="max-w-[1440px] w-full mx-auto md:mt-20 mt-0 mb-10 px-4">
        {/* Platinum Karaoke Section */}
        <div className="mt-10">
          <h2 className="mb-10 font-bold text-[#06529B] text-lg md:text-4xl leading-[1] ">
            The Platinum
          </h2>

          <div className="w-full flex justify-center mb-12">
            <SectionBanner
              link="https://platinumkaraoke.com/"
              img={pk}
              alt="Platinum Karaoke section Banner"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurBrand;
