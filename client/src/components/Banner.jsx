import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Banner = () => {
  return (
    <div className="relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
      <img
        src={assets.main_banner_bg}
        alt="Fresh Groceries Banner"
        className="hidden md:block w-full object-cover h-96 md:h-[500px]"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="Fresh Groceries Banner"
        className="md:hidden w-full object-cover h-64"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent md:bg-gradient-to-r md:from-black/40 md:to-transparent"></div>
      <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-16 md:pb-0 md:pl-12 lg:pl-24">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left text-white max-w-md md:max-w-lg lg:max-w-2xl leading-tight">
          Freshness You Can Trust, Savings You'll Love!
        </h1>
        <p className="text-base md:text-lg text-center md:text-left text-white/90 mt-3 max-w-md md:max-w-lg hidden md:block">
          Quality groceries delivered to your doorstep at unbeatable prices
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
          <Link
            to={"/products"}
            className="flex group items-center justify-center gap-2 px-8 py-3 rounded-full text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Shop Now
            <svg 
              className="w-4 h-4 transition-transform group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <Link
            to={"/products"}
            className="hidden md:flex group items-center justify-center gap-2 px-8 py-3 rounded-full text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all duration-300 border border-white/30"
          >
            Explore Deals
            <svg 
              className="w-4 h-4 transition-transform group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Banner;