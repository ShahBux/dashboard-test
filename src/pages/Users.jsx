import { useState, useEffect } from "react";
import axios from "axios";

export default function Users() {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const limit = 6;

  useEffect(() => {
    axios
      .get(
        `https://dummyjson.com/users?limit=${limit}&skip=${(page - 1) * limit}`
      )
      .then((res) => {
        setUsers(res.data.users);
        setTotal(res.data.total);
      });
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {users.map((u) => (
          <div key={u.id} className="bg-white p-4 rounded shadow flex gap-3">
            <img
              src={u.image}
              alt={u.firstName}
              className="w-14 h-14 rounded-full"
            />
            <div>
              <p className="font-semibold">
                {u.firstName} {u.lastName}
              </p>
              <p className="text-sm text-gray-600">{u.email}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Prev
        </button>
        <span>
          {page} / {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
}
