import { useState } from "react";

const CreateBlog = () => {
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newBlog = {
            id: Date.now(),
            title,
            category,
            image,
            description,
            likes: 0,
            views: 0,
            author: "Techglaz Team",
            date: new Date().toDateString(),
        };

        const oldBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
        localStorage.setItem("blogs", JSON.stringify([newBlog, ...oldBlogs]));

        alert("Blog Published Successfully!");

        // clear form
        setTitle("");
        setCategory("");
        setImage("");
        setDescription("");
    };

    return (
        <div className="create-blog-page">
            <h1>Create New Blog</h1>

            <form className="create-blog-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Blog Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />

                <textarea
                    placeholder="Blog Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <button type="submit">Publish Blog</button>
            </form>
        </div>
    );
};

export default CreateBlog;