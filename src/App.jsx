import React, { useState, useEffect } from "react";
import {BrowserRouter as Router,Routes,Route,Link,useNavigate,useParams}
from "react-router-dom";
import "./App.css"; 

function Welcome() {
  return (
    <div className="welcome">
    <h1>Welcome to My Blog</h1>
    <Link to="/home">
      <button className="btn">Go to Home</button>
    </Link>
    </div>
  );
}

function Home({ posts }) {
  return (
    <div className="home">
    <h2>All Posts</h2>
    <Link to="/new">
      <button className="btn">+ New Post</button>
    </Link>
    <div className="posts">
      {posts.map((post, index) => (
        <div key={index} className="card">
          <img src={post.image} alt={post.title} />
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          <Link to={`/post/${index}`}>
          <button className="btn">View</button>
          </Link>
        </div>
        ))}
      </div>
    </div>
  );
}

function NewPost({ addPost }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    addPost({ title, description, image });
    navigate("/home");
  };

  return (
    <div className="form-container">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Post Title" value={title} onChange={(e) => setTitle(e.target.value)} required/>
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required/>
        <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} required/>
        <button className="btn" type="submit"> Post</button>
      </form>
      <button className="btn" onClick={() => navigate("/home")}>Back</button>
    </div>
  );
}

function ViewPost({ posts }) {
  const { id } = useParams();
  const post = posts[id];

  if (!post) return <h2>Post not found</h2>;
  return (
    <div className="view-post">
      <h2>{post.title}</h2>
      <img src={post.image} alt={post.title} />
      <p>{post.description}</p>
    </div>
  );
}

function App() {
  const [posts, setPosts] = useState([
    {
      title: "first post",
      description: "First Post...",
      image: "https://i.pinimg.com/originals/d8/4d/6c/d84d6cbdc6f9155a56f64c6d1b3f9d8a.jpg",
    },
  ]);

  const addPost = (newPost) => {
    setPosts([...posts, newPost]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home posts={posts} />} />
        <Route path="/new" element={<NewPost addPost={addPost} />} />
        <Route path="/post/:id" element={<ViewPost posts={posts} />} />
      </Routes>
    </Router>
  );
}

export default App;
