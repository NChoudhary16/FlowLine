import React from "react";
import logo from "../../assets/Phosphor.png";

const Hero = () => {
  return (
    <div className=" py-4 px-8 mt-8 max-w-7xl mx-auto flex-col justify-center gap-1.5 ">
      <h1 className="selection:bg-white max-w-4xl mx-auto pb-3 pt-0 text-6xl text-center text-primary-900/95 font-medium  tracking-tight leading-[0.6]">
        Boost your
        <span
          className="inline-flex items-center justify-center align-middle mx-4 
                   w-20 h-20 rounded-2xl 
                   bg-white/70 backdrop-blur-lg shadow 
                   border border-white/50"
        >
          <img
            src={logo}
            alt="Productivity icon"
            className="h-18 w-18 rounded-2xl shadow-md"
          />
        </span>
        productivity without the overwhelm.
      </h1>
      <p className="mt-4 px-4 max-w-2xl mx-auto text-center text-[18px] text-primary-900/70">
        Imagine your tasks running themselves. With Flowline, centralize
        operations, ditch tedious work, and free your team to innovate and grow.
      </p>
      <div className="mt-4 flex justify-center items-center gap-3.5 ">
        <button
          type="button"
          className="px-5 py-3 text-primary-900 transition-all duration-300 ease-out hover:text-accent-200 rounded-xl bg-white border-none text-lg font-semibold
          hover:shadow-[0_8px_24px_rgba(165,127,215,0.35)] 
          hover:-translate-y-0.5"
        >
          Learn How
        </button>
        <button
          type="button"
          className="px-5 py-3 text-primary-900 border-none rounded-xl hover:text-white font-semibold
  bg-[linear-gradient(90deg,#9333ea,#c084fc,#CFB0F2)]
  transition-all duration-500 ease-out
  hover:bg-[linear-gradient(45deg,#9333ea,#c084fc,#CFB0F2)]
  hover:shadow-[0_8px_24px_rgba(165,127,215,0.35)]
  hover:-translate-y-0.5"
        >
          Experience Effortless Efficiency
        </button>
      </div>
    </div>
  );
};

export default Hero;
