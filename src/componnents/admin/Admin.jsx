import styled from "styled-components"
export const Admin = () => {
  return (
    <HomeWrapper>
      <h1>Admin</h1>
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
`