import styled from "styled-components";

export const Block = styled.div`
  background: #D36617;
  position: fixed;
  top: 0;
  left: 0;
  width: 360px;
  height: 1000px;
`
export const Container = styled.div`

`
export const Img = styled.img`
  width: 365px;
  height: 425px;
`
export const BlockTitle =styled.div`
  position: absolute;
  top: 0%;
  display: flex;
  text-align: center;
  justify-content: center;
  flex-direction: column;
  width: 365px;
  margin-top: 5%;
`
export const TitleLarge = styled.p`
  color: aliceblue;
  font-size: 89px;
  font-family: cursive;
  font-weight: 900;
  padding: 0%;
  margin: 0%;
  &.Big {
    margin-top: 5%;
  }

`
export const TitleSmall = styled.p`
  color: aliceblue;
  padding: 0%;
  margin: 0%;
  font-size: 39px;
  font-family: cursive;
  font-weight: 900;
  margin-top: 3%;
`
export const BlockSubmit = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 16px;
  margin-top: 5%;
`
export const InputEmaileTelefone = styled.input`
  width: 258px;
  height: 41px;
  border-radius: 15px;
  border: none;
  background: #B59A87;
  padding-left: 4%;
  color: #000000;
`
export const InputPassword = styled.input`
  width: 258px;
  height: 41px;
  border-radius: 15px;
  border: none;
  background: #B59A87;
  padding-left: 4%;
  color: #000000;
`
export const Button = styled.button`
  width: 270px;
  height: 41px;
  border-radius: 15px;
  border: none;
  font-size: 20px;
  font-weight: 900;
  background: #F2C111;
  cursor: pointer;
  &:hover {
    transform: scale(1.05);
    background: #83f52c;
    color: white;
  }
`
export const ContainerTitle = styled.div`


`
export const Title = styled.p`
  width: 360px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
  letter-spacing: 0.5px;
`
export const BlockButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 20px;
`
export const ButtonConta = styled.button`
  width: 166px;
  height: 41px;
  border-radius: 15px;
  border: none;
  background: #6C5542;
  color: white;
  &:hover {
    transform: scale(1.05);
    background: white;
    color: black;
  }
`
export const ButtonMenu = styled.button`
  width: 270px;
  height: 68px;
  border-radius: 100px;
  border: none;
  font-size: 20px;
  font-weight: 900;
  background: #F2C111;
  font-size: 27.83px;
  &:hover {
    transform: scale(1.05);
    background: #83f52c;
    color: white;
  }
`