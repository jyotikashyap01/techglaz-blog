import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

const blogData = {
    1: {
        title: "Mastering ReactJS: The Future of Frontend Development",
        author: "Techglaz Team",
        date: "10 Jan 2026",
        category: "React",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
        content: `ReactJS has revolutionized how we build web applications. By utilizing a component-based architecture, it allows developers to create modular, maintainable, and scalable user interfaces. 

Key benefits include the Virtual DOM for rapid updates, a rich ecosystem of libraries, and strong backing by Meta. Whether you are building a simple portfolio or a complex enterprise dashboard, React provides the tools necessary for a seamless user experience.`,
    },
    2: {
        title: "Deep Dive into JavaScript ES6+ Features",
        author: "Techglaz Team",
        date: "12 Jan 2026",
        category: "JavaScript",
        image: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72",
        content: `Modern JavaScript (ES6 and beyond) is the backbone of today's web. Features like Arrow Functions, Destructuring, and Async/Await have made the code cleaner and more efficient.

Understanding these concepts is not just about writing better code; it's about optimizing performance and ensuring compatibility with modern frameworks like React and Node.js. Staying updated with these features is essential for every professional developer.`,
    },
    3: {
        title: "Why Practical Projects Outshine Theoretical Learning",
        author: "Techglaz Team",
        date: "15 Jan 2026",
        category: "Career",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
        content: `In the tech industry, your portfolio speaks louder than your certificate. Real-world projects force you to tackle actual bugs, handle API integrations, and manage state in ways a tutorial never can.

Building projects helps in developing a problem-solving mindset, which is the most sought-after skill by top tech companies. Start building today to bridge the gap between learning and earning.`,
    },
};

function BlogDetails() {
    const { id } = useParams();
    const blog = blogData[id];
    const [views, setViews] = useState(0);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    useEffect(() => {
        setViews((v) => v + 1);
    }, []);

    const addComment = () => {
        if (comment.trim() === "") return;
        setComments([...comments, comment]);
        setComment("");
    };

    if (!blog) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Blog Post Not Found</h2>;

    return (
        /* ✅ BACKGROUND IMAGE WRAPPER ADDED */
        <div className="blog-details-page">

            <div className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
                <div className="card" style={{ padding: "30px", borderRadius: "12px" }}>

                    {/* IMAGE */}
                    <div style={{ textAlign: "center", marginBottom: "25px" }}>
                        <img
                            src={blog.image}
                            alt={blog.title}
                            style={{
                                width: "100%",
                                maxWidth: "550px",
                                borderRadius: "12px",
                                objectFit: "cover"
                            }}
                        />
                    </div>

                    <h1 style={{ fontSize: "2.2rem", marginBottom: "15px" }}>{blog.title}</h1>

                    <div style={{ borderBottom: "1px solid #ddd", paddingBottom: "15px", marginBottom: "20px" }}>
                        <span><b>✍️ Author:</b> {blog.author}</span> |
                        <span><b> 📅 Date:</b> {blog.date}</span> |
                        <span><b> 🏷️ Category:</b> {blog.category}</span>
                        <p style={{ marginTop: "10px" }}>👁 {views} People read this</p>
                    </div>

                    <p style={{ fontSize: "1.1rem", lineHeight: "1.8", whiteSpace: "pre-line" }}>
                        {blog.content}
                    </p>

                    {/* COMMENTS */}
                    <div style={{ marginTop: "40px" }}>
                        <h3>Discussion ({comments.length})</h3>

                        <textarea
                            placeholder="Share your thoughts..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            style={styles.textarea}
                        />

                        <button onClick={addComment} style={styles.btn}>
                            Post Comment
                        </button>

                        {comments.map((c, i) => (
                            <div key={i} style={styles.commentCard}>
                                <b>User:</b> {c}
                            </div>
                        ))}
                    </div>

                    <Link to="/blogs" style={{ display: "inline-block", marginTop: "30px", fontWeight: "bold" }}>
                        ← Back to Articles
                    </Link>
                </div>
            </div>
        </div>
    );
}

const styles = {
    textarea: {
        width: "100%",
        height: "100px",
        padding: "15px",
        marginTop: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc"
    },
    btn: {
        marginTop: "12px",
        padding: "10px 24px",
        background: "#4f46e5",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
    },
    commentCard: {
        marginTop: "12px",
        padding: "12px",
        borderRadius: "8px",
        background: "#f1f5f9"
    }
};

export default BlogDetails;