import { useState } from "react";
import { Button, StyledContainer } from "./Styles";
function ButtonTest() {
  const [state, setState] = useState(100);
  const handleLikes = () => {
    setState((state) => {
      return state === 101 ? 100 : state + 1;
    });
  };
  return (
    <StyledContainer>
      <Button state={state} onClick={handleLikes}>{`Likes | ${state}`}</Button>
    </StyledContainer>
  );
}

export default ButtonTest;
