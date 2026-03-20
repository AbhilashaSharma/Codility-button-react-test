import styled from "styled-components";
const StyledContainer = styled.div`
  display: grid;
`;
const Button = styled.button`
  background: linear-gradient(135deg, #6366f1, #ec4899);
  padding: 10px 28px;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition:
    opacity 0.3s ease,
    transform 0.2s ease;
  color: ${({ state }) => (state === 101 ? "blue" : "black")};
  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
  &:active {
    transform: scale(0.98);
  }
`;
export { Button, StyledContainer };
