import { useReducer } from "react";
import styled from "styled-components";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "DECREMENT":
      return { count: state.count - 1 };
    case "INCREMENT":
      return { count: state.count + 1 };
    default:
      return state;
  }
}

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CounterWrapper>
      <h2>Counter</h2>
      <Count>{state.count}</Count>

      <Buttons>
        <Btn onClick={() => dispatch({ type: "DECREMENT" })}>−</Btn>
        <Btn onClick={() => dispatch({ type: "INCREMENT" })}>+</Btn>
      </Buttons>
    </CounterWrapper>
  );
}
const CounterWrapper = styled.div`
  margin: 8rem auto;
  padding: 2rem;
  width: 300px;

  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  text-align: center;
`;

const Count = styled.p`
  font-size: 3rem;
  font-weight: bold;
  margin: 1rem 0;
`;

const Buttons = styled.div`
  display: flex;
  justify-content: space-around;
`;

const Btn = styled.button`
  width: 50px;
  height: 50px;
  font-size: 1.5rem;

  border: none;
  border-radius: 50%;
  background: #741188;
  color: white;
  cursor: pointer;

  &:hover {
    background: #5e0d70;
  }
`;
