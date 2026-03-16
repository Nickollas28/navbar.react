import styled from "@emotion/styled"

const Botao = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s;

  background: ${props => props.tipo === "primario" ? "#ff7a00" : "#cccccc"};
  color: ${props => props.tipo === "primario" ? "white" : "black"};

  &:hover{
    background: ${props => props.tipo === "primario" ? "#cc6200" : "#999999"};
  }
`

export default Botao