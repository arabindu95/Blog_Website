import React from "react";
import Button from "./ui/Button";
import { Link } from "react-router-dom";
import heroimg from "../images/developer.png";

const Hero = () => {
  return (
    <div className="w-full min-h-screen px-4 md:px-0 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center min-h-screen md:my-0">
        <div className="max-w-2xl dark:invert">
          <h1 className="text-4xl md:text-6xl font-bold my-4 ">
            Explore the Latest Tech & Web Trends
          </h1>
          <p className="text-lg md:text-xl mb-6 opacity-80 ">
            Stay ahead with in depth articles, tutorials & insights on web
            development, disital marketing and tech innovations
          </p>
          <div className="flex space-x-4">
            <Link>
              <Button className="">Get Started</Button>
            </Link>
            <Link>
              <Button className="outline">Learn More</Button>
            </Link>
          </div>
        </div>
        <div>
          <img
            src={heroimg}
            alt=""
            className=" md:w-335 md:h-142 mt-10 h-fit"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
