import React, { useEffect, useState } from "react";
import Card from "./components/cards";
function App() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(data => setPosts(data));
  }, []);
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Post Feed</h1>
      <div className="container">
        {posts.map(post => (
          <Card key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
export default App;
