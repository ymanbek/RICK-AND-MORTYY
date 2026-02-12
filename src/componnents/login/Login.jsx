import { useEffect, useState } from "react";
import styled from "styled-components";
export const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [emailIsValid, setEmailIsValid] = useState(true);

  const [password, setPassword] = useState("");
  const [passwordIsValid, setPasswordIsValid] = useState(true);

  const [formIsValid, setFormIsValid] = useState(false);

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleEmailValidate = () => setEmailIsValid(email.includes("@"));
  const handlePasswordValidate = () =>
    setPasswordIsValid(password.trim().length > 6);

  useEffect(() => {
    setFormIsValid(email.includes("@") && password.trim().length > 6);
  }, [email, password]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onLogin(email, password);
  };
  return (
    <StyledContainer>
      <form onSubmit={handleSubmit}>
        <StyledControlWrapper className={emailIsValid ? "" : "validate"}>
          <label htmlFor="email">E-Mail</label>
          <StyledInput
            type="text"
            id="email"
            value={email}
            onChange={handleEmailChange}
          />
        </StyledControlWrapper>

        <StyledControlWrapper className={passwordIsValid ? "" : "validate"}>
          <label htmlFor="password">Password</label>
          <StyledInput
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordChange}
            onBlur={handlePasswordValidate}
          />
        </StyledControlWrapper>
        <StyledButton disabled={!formIsValid}>Log in</StyledButton>
      </form>
    </StyledContainer>
  );
};

const StyledContainer = styled.div`
  box-shadow: 0 2px 8px #a2a2a2;
  border-radius: 1rem;

  width: 35%;
  margin: auto;
  padding: 2rem;
  margin-top: 7rem;
`;

const StyledInput = styled.input`
  display: block;
  flex: 3;
  font: inherit;
  padding: 0.35rem 0.35rem;
  border-radius: 6px;
  border: 1px solid #ccc;
`;
const StyledButton = styled.button`
  background-color: #e605b0;
  border: none;
  padding: 0.5rem 2rem;
  border-radius: 1rem;
  color: white;
  cursor: pointer;

  &: disabled,
  &: focus:disabled,
  &:hover:disabled,
  &:active:disabled {
  background: #ccc;
  border-color: #ccc;
  color: #666666;
  cursor: not-allowed;
  }
`;
const StyledControlWrapper = styled.div`
  margin: 1rem 0;
  display: flex;
  align-items: stretch;
  flex-direction: column;

  &.validate input {
    border-color: red;
    background: #fadada;
  }
`;
