import CareersBanner from "../assets/images/banner/CAREERS.webp";
import CareerDepartmentSection from "../components/career/CareerDepartmentSection";
import Banner from "../Components/banner/Banner";

function Careers() {
  return (
    <>
      <div>
        <Banner img={CareersBanner} alt="Career" />
        <CareerDepartmentSection />
      </div>
    </>
  );
}

export default Careers;
