import React from "react";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithubSquare, FaInstagramSquare } from "react-icons/fa";
import myimg from "../images/myimg.jpg";

const Hero = React.forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      id="hero"
      className="min-h-screen flex items-start justify-center px-4 lg:px-16 pt-32"
    >
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-start gap-12">

        {/* TEXT */}
        <div className="flex-1 text-center lg:text-left mt-12 lg:mt-24">
          <h3 className="text-lg lg:text-2xl font-medium text-gray-600 mb-3">
            <span className="border-b-2 border-[#cccccc] pb-1">
              Senior Full Stack Developer
            </span>
          </h3>

          <h3 className="text-lg lg:text-2xl font-medium text-gray-600 mb-8">
            <span className="border-b-2 border-[#cccccc] pb-1">
              React.js & C# .NET
            </span>
          </h3>

          <p className="text-base lg:text-lg text-gray-400 leading-relaxed mb-8">
           I am a full-stack developer with extensive experience in designing, building, and optimizing scalable and high-performance web solutions.
          </p>


           {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-6 mt-10">
          <a href="https://au.linkedin.com/in/fahim37/" target="_blank" rel="noreferrer">
            <FaLinkedin className="w-9 h-9 text-[#0077B5] hover:scale-110 transition" />
          </a>

          <a href="https://github.com/Arman3747" target="_blank" rel="noreferrer">
            <FaGithubSquare className="w-9 h-9 text-gray-300 hover:scale-110 transition" />
          </a>

          <a href="https://www.instagram.com/fahimarman1/" target="_blank" rel="noreferrer">
            <FaInstagramSquare className="w-9 h-9 text-pink-400 hover:scale-110 transition" />
          </a>
        </div>

        </div>
        
       

        {/* IMAGE */}
        <div className="flex-1 flex justify-center -mt-12 lg:-mt-24">
          <img
            src={myimg}
            alt="Profilbild"
            className="w-64 h-64 lg:w-80 lg:h-80 object-cover rounded-full shadow-lg border-4 border-gray-300 hover:scale-105 transition-transform"
          />
        </div>

      </div>
    </section>
  );
});

export default Hero;
