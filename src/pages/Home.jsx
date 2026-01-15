import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="home-page">
            {/* HERO SECTION */}
            <section className="hero">
                <div className="hero-box">
                    <h1>Welcome to Techglaz Blog</h1>

                    <p className="hero-text">
                        A modern platform for exploring technology, web development,
                        and real-world digital innovation.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/blogs" className="btn primary">Explore Blogs</Link>
                        <Link to="/about" className="btn secondary">About Me</Link>
                    </div>
                </div>
            </section>

            {/* WHY TECHGLAZ */}
            <section className="why-techglaz">
                <div className="why-content">
                    <div className="why-text">
                        <h2>Why Techglaz?</h2>

                        <div className="features">
                            <div className="feature-card">
                                <h3>Modern Stack</h3>
                                <p>
                                    Built using component-based architecture for scalability and speed.
                                </p>
                            </div>

                            <div className="feature-card">
                                <h3>Responsive Design</h3>
                                <p>
                                    Fully optimized for all devices — from mobile screens to desktops.
                                </p>
                            </div>

                            <div className="feature-card">
                                <h3>Optimized UX</h3>
                                <p>
                                    Fast navigation and intuitive routing for a smooth user journey.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* IMAGE SIDE */}
                    <div className="why-image"></div>
                </div>
            </section>

            {/* OUR VISION */}
            <section className="vision">
                <h2>Our Vision</h2>
                <p>
                    At Techglaz, the goal is to bridge the gap between complex technical
                    concepts and practical implementation. This project highlights the
                    integration of industry-standard frontend practices with real-world
                    usability.
                </p>

                <p>
                    Ready to dive into the world of tech?
                </p>

                <Link to="/blogs" className="btn primary">
                    Start Reading →
                </Link>
            </section>
        </div>
    );
};

export default Home;