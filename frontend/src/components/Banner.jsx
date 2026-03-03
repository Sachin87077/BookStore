import React from "react";
import banner from "/Banner.png";

function Banner() {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
      <div className="w-full md:w-1/2 mt-12 md:mt-36">
        <h1 className="text-2xl md:text-4xl font-bold">
          Hello, welcome here to learn something{" "}
          <span className="text-pink-500">new everyday!!!</span>
        </h1>

        <p className="mt-4 text-sm md:text-xl">
          Learn new skills, read books, and grow your knowledge.
        </p>

        <button className="btn mt-6 btn-secondary">
          Get Started
        </button>
      </div>

      <div className="w-full md:w-1/2 mt-10">
        <img
          src={banner}
          alt="Banner"
          className="md:w-[550px] md:h-[460px] md:ml-12"
        />
      </div>
    </div>
  );
}

export default Banner;