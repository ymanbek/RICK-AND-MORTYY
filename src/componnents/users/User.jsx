import { useEffect, useState } from "react";
import styled from "styled-components";

export const User = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <HomeWrapper>
        <p>Loading...</p>
      </HomeWrapper>
    );
  }

  if (error) {
    return (
      <HomeWrapper>
        <p>{error}</p>
      </HomeWrapper>
    );
  }

  return (
    <HomeWrapper>
      <h1>Users</h1>
      <UserList>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </UserList>
    </HomeWrapper>
  );
};

const HomeWrapper = styled.div`
  width: 90%;
  max-width: 40rem;
  padding: 3rem;
  margin: 2rem auto;
  text-align: center;

  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
  border-radius: 10px;
`;
const UserList = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 1.5rem;

  li {
    padding: 0.5rem;
    border-bottom: 1px solid #ccc;
  }`