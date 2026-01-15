import { useParams, useNavigate } from "react-router-dom";
import { getBlogs, saveBlogs } from "../utils/localStorage";
import { useState } from "react";

export default function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();
    const blogs = getBlogs();
    const blog = blogs.find(b => b.id === id);

    const [title, setTitle] = useState(blog.title);

    const update = () => {
        blog.title = title;
        saveBlogs(blogs);
        navigate("/blogs");
    };

    const remove = () => {
        if (window.confirm("Delete blog?")) {
            saveBlogs(blogs.filter(b => b.id !== id));
            navigate("/blogs");
        }
    };

    return (
        <div>
            <h1>Edit Blog</h1>
            <input value={title} onChange={e => setTitle(e.target.value)} />
            <button onClick={update}>Update</button>
            <button onClick={remove}>Delete</button>
        </div>
    );
}