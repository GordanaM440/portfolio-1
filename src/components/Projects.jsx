import React from 'react';

const projects = [
  {
    title: 'MrCake',
    description: 'A bakery / cake shop project built with React.',
    github: 'https://github.com/GordanaM440/MrCake',
  },
  {
    title: 'My CV',
    description: 'Personal CV website showcasing skills and experience.',
    github: 'https://github.com/GordanaM440/MyCv',
  },
  {
    title: 'ToDo List',
    description: 'A simple and interactive ToDo List application built with React.',
    github: 'https://github.com/GordanaM440/ToDoList',
  },
];

const Projects = ({ sectionRef }) => {
  return (
    <div className="my-12 px-2 lg:px-16">
      <h1
        ref={sectionRef}
        id="projects"
        className="scroll-mt-32 text-5xl text-center mb-12 font-bold"
      >
        Projects
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-4">
              {project.title}
            </h2>

            <p className="mb-6 text-gray-600">
              {project.description}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
