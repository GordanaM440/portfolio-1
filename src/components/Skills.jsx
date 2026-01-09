import React, { forwardRef } from "react";

const skillsData = [
  {
    title: "Languages & Databases",
    items: [
      { name: "HTML", img: "https://i.ibb.co/RTYr3R8K/html.png" },
      { name: "CSS", img: "https://i.ibb.co/zVLbx2vd/css.png" },
      { name: "JavaScript", img: "https://i.ibb.co/B5bBssz7/javacsript.png" },
      { name: "MongoDB", img: "https://i.ibb.co/JwBVXnwW/mongodb.png" },
       { name: "MySQL", img: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg" },

    ],
  },
  {
    title: "Frameworks & Technologies",
    items: [
      { name: "React", img: "https://i.ibb.co/VYycSH4m/react.png" },
      { name: "Node.js", img: "https://i.ibb.co/JFM8krnK/nodejs.png" },
      { name: "Tailwind CSS", img: "https://i.ibb.co/s9mr5SrN/tailwindcss.png" },
      { name: "Bootstrap", img: "https://i.ibb.co/zhRy1T49/bootstrap.png" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git", img: "https://i.ibb.co/mFqQR63X/git.png" },
    ],
  },
];

const Skills = forwardRef((props, ref) => {
  return (
    <section className="my-24 px-2 lg:px-16">
      <h1
        ref={ref}
        id="skills"
        className="scroll-mt-32 text-5xl text-center mb-20 font-bold"
      >
        Skills
      </h1>

      {skillsData.map((category, index) => (
        <div key={index} className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-10">
            {category.title}
          </h2>

          <div className="flex flex-wrap justify-center gap-8">
            {category.items.map((skill, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col items-center"
              >
                <img
                  src={skill.img}
                  alt={skill.name}
                  className="w-[64px] md:w-[96px] lg:w-[112px] p-2 transition-transform duration-300 group-hover:scale-110"
                />

                {/* Tooltip */}
                <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition text-sm font-medium">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
});

export default Skills;
