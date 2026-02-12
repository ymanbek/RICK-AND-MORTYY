import { useEffect, useState } from "react";
import styled from "styled-components";

export const RickMorty = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Wrapper>Loading...</Wrapper>;
  }

  return (
    <Wrapper>
      <h1>Rick & Morty</h1>

      <CardGrid>
        {characters.map((char) => (
          <Card key={char.id}>
            <img src={char.image} alt={char.name} />
            <h3>{char.name}</h3>
            <p>{char.status}</p>
          </Card>
        ))}
      </CardGrid>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  margin: 8rem auto;
  max-width: 1200px;
  padding: 1rem;
  text-align: center;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);

  img {
    width: 100%;
  }

  h3 {
    margin: 0.5rem 0;
  }

  p {
    color: gray;
    margin-bottom: 1rem;
  }
`;
