import React from 'react';

const AboutMe = ({ ref }) => {
    return (
        <div className='my-12 px-2 lg:px-16'>
            
            <h1 ref={ref} id="about" className='scroll-mt-32 text-5xl text-center mb-12 font-bold'>About me</h1>

            <p className='text-xl text-justify'>I started my journey in web development with HTML and CSS, and quickly discovered how much fun it is to build things that people actually use. JavaScript became my favorite tool for making the web more interactive and dynamic, and I love seeing my ideas come to life directly in the browser. Over the years, I have also worked with PHP and MySQL, which has given me the ability to build complete web solutions with both frontend and backend. I have used C# and .NET for more advanced projects where performance and stability are important. I also have experience with Bootstrap, which allows me to quickly create beautiful and responsive design solutions.</p>
            <br />

            <p className='text-xl text-justify'>Writing clean, well-structured code is something I value highly – it makes both development and maintenance much easier.
I enjoy working in the entire development process, from ideation and planning to implementation and launch.
Security and usability are always in focus when I build solutions.</p>
            <br />

            <p className='text-xl text-justify'>
            I like to solve problems creatively and find smart technical solutions that work in practice.
Collaborating with other developers and designers has taught me the importance of clear communication and structure.
I am always curious about new technologies and frameworks, and I strive to keep my projects modern and efficient.
The best thing about web development is that you can constantly learn something new and improve your solutions.
I want to create web solutions that not only work, but also provide a positive experience for users.
With my combination of front-end and back-end skills, I can take a project from idea to finished product.
In short, I love building things on the web that people enjoy using, and I want to continue to develop and take on new challenges.</p>

        </div>
    );
};

export default AboutMe;