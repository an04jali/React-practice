
//state variables : 8seState : it re render and and fetches 
// we use usState to call repetive times, state varables re render, helps in side
import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(5);

  useEffect(() => {
    async function GithubProfile() {
      try {
        const response = await fetch("https://api.github.com/users");
        const data = await response.json();

        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    }

    GithubProfile();
  }, []);

  return (
    <>
      <h1 style={{ textAlign: "center" }}>GitHub Users</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="number"
          min="1"
          max={users.length}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          placeholder="Enter number of users"
        />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {users.slice(0, count).map((user) => (
          <div
            key={user.id}
            style={{
              textAlign: "center",
              border: "1px solid black",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <img
              src={user.avatar_url}
              alt={user.login}
              height="100"
              width="100"
              style={{ borderRadius: "50%" }}
            />
            <h3>{user.login}</h3>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;