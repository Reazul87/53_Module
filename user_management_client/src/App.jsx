import { use, useState } from "react";
import "./App.css";

const userPromise = fetch("http://localhost:5000/users").then((res) =>
  res.json()
);

function App() {
  const initialUser = use(userPromise);
  const [users, setUsers] = useState(initialUser);

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const username = e.target.name.value;

    const newUser = {
      username,
      email,
    };

    // send to server
    fetch("http://localhost:5000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        const newUsers = [...users, data];
        setUsers(newUsers);
        e.target.reset();
      });
  };

  return (
    <div className="min-h-[96vh] flex items-center justify-center bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 relative overflow-hidden">
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-5 lg:p-10 text-white">
        <div className="max-w-lg text-center lg:text-left">
          <h1 className="text-2xl font-extrabold drop-shadow-lg">
            Create Your Account
          </h1>
          {users.map((user) => (
            <div key={user.id} user={user}>
              <h4>{user.username}</h4>
              <p>{user.email}</p>
            </div>
          ))}
        </div>

        <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-5 md:p-8">
          <h2 className="text-xl md:text-2xl font-semibold mb-6 text-center text-white">
            Sign Up
          </h2>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Your Name
              </label>
              <input
                required
                type="text"
                name="name"
                placeholder="Your profile name"
                className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                required
                type="email"
                name="email"
                placeholder="example@email.com"
                className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
              />
            </div>

            <button
              type="submit"
              className="text-black bg-blue-700 rounded-lg py-2.5 px-5"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
