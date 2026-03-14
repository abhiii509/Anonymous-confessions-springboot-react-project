import { useState, useEffect } from "react";
import axios from "axios";
import PostConfession from "./components/PostConfession"
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ConfessionFeed from "./components/ConfessionFeed";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [confessions, setConfessions] = useState([]);

  const fetchConfessions = async () => {
    const res = await axios.get("http://localhost:8080/confessions");
    setConfessions(res.data);
  };

  useEffect(() => {
    fetchConfessions();
  }, []);

  const handleSubmit = async () => {
    await axios.post("http://localhost:8080/confessions", { message });
    setMessage("");
    fetchConfessions();
  };

  const likeConfession = async (id) => {
    await axios.put(`http://localhost:8080/confessions/${id}/like`);
    fetchConfessions();
  };

  const deleteConfession = async (id) => {
    await axios.delete(`http://localhost:8080/confessions/${id}`);
    fetchConfessions();
  };

  return (
    <>
      <Navbar />
      <Hero />
      <PostConfession
message={message}
setMessage={setMessage}
handleSubmit={handleSubmit}
/>
      <Features />

      <ConfessionFeed
        confessions={confessions}
        likeConfession={likeConfession}
        deleteConfession={deleteConfession}
      />

      <button className="post-btn" onClick={handleSubmit}>
        Post Spill
      </button>

      <Footer />
    </>
  );
}

export default App;
