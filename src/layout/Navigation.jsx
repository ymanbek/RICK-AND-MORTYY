import styled from "styled-components";
const Navigation = ({navigateToAdmin}) => (
  <StyledNav>
    <ul>
      <li onClick={(e) => navigateToAdmin(e,'counter')}>
        <a href="/">Counter</a>
      </li>
      <li onClick={(e) => navigateToAdmin(e,'users')}>
        <a href="/">Users</a>
      </li>
      <li onClick={(e) => navigateToAdmin(e,'admin')}>
        <a href="/">Admin</a>
      </li>
      <li onClick={(e) => navigateToAdmin(e,'rick-morty')}>
        <a href="/">Rick and Morty</a>
      </li>

      <li>
        <button>Log out</button>
      </li>
    </ul>
  </StyledNav>
);
export default Navigation;

const StyledNav = styled.nav`
ul {
list-style: none;
display: flex;
align-items: ceenter;
gap: 2rem;
}

a {
text-decaration: none;
color: white;
cursor-pointer;
}

button {
background-color: #e605b0;
border: none;
padding: 0.5rem 2rem;
border-radius: 1rem;
color: white;
}
`;
