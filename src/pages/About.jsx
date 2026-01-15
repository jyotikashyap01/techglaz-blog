const About = () => {
    return (
        <div className="about-page">
            <div className="about-container">

                <h1 className="about-title">About Me</h1>
                <p className="about-subtitle">
                    Developer | Tech Enthusiast | Problem Solver
                </p>

                <section>
                    <p>
                        Hello! I am the creator of <b>Techglaz Blog</b>. As a developer, I
                        thrive at the intersection of logic and creativity. This project is
                        a reflection of my journey in mastering modern web technologies and
                        my commitment to building digital solutions that are both functional
                        and visually engaging.
                    </p>
                </section>

                <section>
                    <h2>Professional Profile</h2>
                    <p>
                        With a solid foundation in Computer Science principles, I specialize
                        in ReactJS development. My approach focuses on writing modular,
                        maintainable code and ensuring that every component serves a clear
                        purpose for the end-user.
                    </p>
                </section>

                <section>
                    <h2>My Technical Toolkit</h2>

                    <div className="tech-table">
                        <div>
                            <h4>Frontend</h4>
                            <p>ReactJS, HTML5, CSS3 (SASS/Tailwind), JavaScript (ES6+)</p>
                        </div>

                        <div>
                            <h4>Tools & Version Control</h4>
                            <p>Git, GitHub, NPM, VS Code</p>
                        </div>

                        <div>
                            <h4>UI / UX Design</h4>
                            <p>Responsive Design, Wireframing, Component Architecture</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2>The Techglaz Mission</h2>
                    <p>
                        I built Techglaz to serve as a knowledge hub. My mission is to
                        simplify complex programming concepts through well-structured
                        content and clean user interfaces.
                    </p>

                    <ul>
                        <li>Implementing client-side routing for seamless navigation</li>
                        <li>Managing complex state logic across multiple components</li>
                        <li>Optimizing web performance for faster load times</li>
                    </ul>
                </section>

                <section>
                    <h2>Continuous Learning</h2>
                    <p>
                        I believe great software is never finished — only improved. Beyond
                        this project, I am constantly exploring new frameworks and backend
                        integrations to become a more versatile Full-Stack Developer.
                    </p>

                    <p className="closing-line">
                        Let’s build something amazing together.
                    </p>
                </section>

            </div>
        </div>
    );
};

export default About;