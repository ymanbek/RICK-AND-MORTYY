import styled from "styled-components";
import Navigation from "./Navigation";

const Header = ({isLogged, navigateToAdmin}) => {
  return (
    <StyledHeader>
      <h1>A Typical Page</h1>

      {isLogged && <Navigation navigateToAdmin={navigateToAdmin}/>}
    </StyledHeader>
  );
};
export default Header;

const StyledHeader = styled.header`
position: fixed;
top: 0;
left: 0; 

width: 100vw;
height: 9vh;

background: #741188;
color: white;
padding: 0 2rem;

display: flex;
justify-content: space-between;
align-items: center;
`;
