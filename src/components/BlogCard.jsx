import { useState } from "react";

export default function BlogCard({ blog }) {
    const [likes, setLikes] = useState(blog.likes);

    return (
        <div style={styles.card}>
            <h3>{blog.title}</h3>
            <p>{blog.desc}</p>

            <button onClick={() => setLikes(likes + 1)}>
                ❤️ Like {likes}
            </button>
        </div>
    );
}

const styles = {
    card: {
        border: "1px solid gray",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "15px",
    },
};