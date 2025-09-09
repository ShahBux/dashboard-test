import { useState } from "react";

const Profile = () => {
  // Hardcoded user from DummyJSON
  const hardcodedUser = {
    id: 1,
    firstName: "Emily",
    lastName: "Johnson",
    email: "emily.johnson@x.dummyjson.com",
    username: "emilys",
    password: "emilyspass",
    image: "https://dummyjson.com/icon/emilys/128",
  };

  // State for editable fields
  const [name, setName] = useState(
    `${hardcodedUser.firstName} ${hardcodedUser.lastName}`
  );
  const [email, setEmail] = useState(hardcodedUser.email);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("✅ Profile updated locally (not saved to server)");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-200">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
          <p className="text-gray-600 mt-2">Manage your account details</p>
        </div>

        {message && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
            {message}
          </div>
        )}

        <div className="flex items-center gap-4 mb-6">
          <img
            src={hardcodedUser.image}
            alt={hardcodedUser.firstName}
            className="w-20 h-20 rounded-full border border-gray-300"
          />
          <div>
            <p className="text-lg font-semibold text-gray-800">{name}</p>
            <p className="text-sm text-gray-500">
              Username: {hardcodedUser.username}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Enter your email"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition"
          >
            Save Changes
          </button>
        </form>

        <div className="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-200">
          <h3 className="font-medium text-purple-800 mb-2">
            Hardcoded Credentials
          </h3>
          <p className="text-sm text-purple-700">
            <span className="font-medium">Username:</span>{" "}
            {hardcodedUser.username}
          </p>
          <p className="text-sm text-purple-700">
            <span className="font-medium">Password:</span>{" "}
            {hardcodedUser.password}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
