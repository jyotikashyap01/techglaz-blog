import { Link } from "react-router-dom";

const Blogs = () => {
    const blogs = [
        {
            id: 1,
            title: "Introduction to ReactJS",
            author: "Techglaz Team",
            date: "10 Jan 2026",
            category: "React",
            description:
                "An overview of ReactJS and its role in building modern, scalable user interfaces.",
            likes: 120,
            views: 540,
        },
        {
            id: 2,
            title: "Understanding JavaScript ES6",
            author: "Techglaz Team",
            date: "12 Jan 2026",
            category: "JavaScript",
            description:
                "A detailed explanation of ES6 features that improve code readability and efficiency.",
            likes: 95,
            views: 410,
        },
        {
            id: 3,
            title: "Importance of Real-World Projects",
            author: "Techglaz Team",
            date: "15 Jan 2026",
            category: "Career",
            description:
                "Why practical projects are essential for skill development and career growth.",
            likes: 150,
            views: 620,
        },
    ];

    return (
        <div className="blogs-page">
            <h1 className="page-title">Blogs</h1>

            <div className="blogs-container">
                {blogs.map((blog) => (
                    <div className="blog-card" key={blog.id}>
                        <h2>{blog.title}</h2>

                        <p className="blog-meta">
                            Author: {blog.author} | Date: {blog.date}
                        </p>

                        <span className="category">{blog.category}</span>

                        <p className="blog-desc">{blog.description}</p>

                        <div className="blog-stats">
                            <span>❤️ {blog.likes} Likes</span>
                            <span>👁 {blog.views} Views</span>
                        </div>

                        <Link to={`/blogs/${blog.id}`} className="read-more">
                            Read More →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );

};

export default Blogs;