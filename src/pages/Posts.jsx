import { useEffect, useState, useMemo } from "react";
import axios from "axios";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts").then((res) => {
      setPosts(res.data.slice(0, 20));
    });
  }, []);

  const filtered = useMemo(() => {
    return posts.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));
  }, [posts, q]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Posts</h2>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by title..."
        className="border px-3 py-2 mb-4 w-full max-w-md rounded"
      />
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">{p.title}</h3>
            <p className="text-sm text-gray-600">{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
