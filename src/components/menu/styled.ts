import styled from "styled-components";

export const Block = styled.div`
  background: #F6E2D3;
  position: absolute;
  top: 0;
  left: 0;
  width: 360px;
`
export const BlockTile = styled.div`
  width: 360px;
  display: flex;
  justify-content: space-evenly;
  display: flex;
  margin-top: 4%;
`
export const Title = styled.p`
  font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
  font-weight: 600;
  font-size: 23px;
  color: #ffa07a;
  margin: 0%;
  padding: 0%;
  transition: 0.3s ease;
  text-decoration: none;

  &:hover {
    transform: scale(1.05);
    color: #D66E23;
    border: 1px solid black;
    border-top: none;
    border-left: none;
    border-right: none;
    height: 25px;
  }
`;

export const Content = styled.div`
  margin: 0%;
  padding: 0%;
  margin-left: 2%;
`
export const Bloc = styled.div`
  display: flex;
  gap: 7%;

`
export const Container = styled.div`
  width: 148px;
  height: 271px;
  background: rgba(49, 25, 3, 0.7);
  border-radius: 15px;
  padding-left: 3%;
  margin-top: 5%;
`
export const ContainerImg = styled.div`
  margin: 0%;
  padding: 0%;
`
export const ImgContainer = styled.img`
  border-radius: 15px;
  width: 138px;
  height: 150px;
  margin: 0%;
  padding: 0%;
  margin-top: 8%;
`
export const BlockTitle = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0%;
  padding: 0%;
  gap: 10px;
`      

export const TitleWhiteLorge =styled.p`
  margin: 0%;
  padding: 0%;
  font-size: 15px;
  font-family: "Mulish", sans-serif;
  color: white;
  margin-top: 6%;
`
export const TitleWhiteSmall = styled.p`
  margin: 0%;
  padding: 0%;
  font-size: 8px;
  font-family: "Mulish", sans-serif;
  color: white;
`
export const TitleLorgeYellow = styled.p`
  margin: 0%;
  padding: 0%;
  font-size: 12px;
  font-family: "Mulish", sans-serif;
  color: #F2C111;
`
export const BlockBaseboard =styled.div`
  width: 360px;
  height: 140px;
  background: rgba(201, 174, 153, 0.8);
  margin-top: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  bottom: 0;
`
export const Button = styled.button`
  background: #F2C111;
  width: 325.88px;
  height: 80px;
  border-radius: 100px;
  color: black;
  font-family: "Mulish", sans-serif;
  border: none;
  font-size: 24.71px;
  font-weight: 600;
  cursor: pointer;
  &:hover{
    transform: scale(1.05);
  }
`