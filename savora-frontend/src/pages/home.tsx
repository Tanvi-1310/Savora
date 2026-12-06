import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/hero";
import Features from "../components/home/Features";
import PopularDishes from "../components/home/PopularDishes";
import DashboardPreview from "../components/home/DashboardPreview";
import Location from "../components/customer/Location";

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E5] text-[#241811] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Features />
        <PopularDishes />
        <DashboardPreview />
        <Location />
      </main>
    </div>
  );
}

export default Home;
