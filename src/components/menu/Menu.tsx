import Header from "../header/Header"
import {Bloc, Block, BlockBaseboard, BlockTile, BlockTitle, Button, Container, ContainerImg, Content, ImgContainer, Title, TitleLorgeYellow, TitleWhiteLorge, TitleWhiteSmall} from "./styled"
import Pizzar from "../../assets/Pizza-de-calabresa 1.png"
import { Link } from "react-router-dom"


export function Menu(){
  return(
    <Block>
      <Header 
        tirar={true}
        font={{marginLeft: '87%'}}
      />
      <BlockTile>
        <Title>PIZZAS</Title>
          <Title as={Link} to="/doce">DOCES</Title>
        <Title as={Link} to="/bebidas">BEBIDAS</Title>
      </BlockTile>

      <Content>
        <Bloc>
          <Container>
            <ContainerImg>
              <ImgContainer src={Pizzar} alt="" />
            </ContainerImg>
            <BlockTitle>
              <TitleWhiteLorge>CALABRESA</TitleWhiteLorge>
              <TitleWhiteSmall>Mussarela,Calabresa e Cebola</TitleWhiteSmall>
              <TitleLorgeYellow>GRANDE = R$:50,00</TitleLorgeYellow>
              <TitleLorgeYellow>MEDIA = R$:40,00</TitleLorgeYellow>
            </BlockTitle>
          </Container>

          <Container>
            <ContainerImg>
              <ImgContainer src={Pizzar} alt="" />
            </ContainerImg>
            <BlockTitle>
              <TitleWhiteLorge>CALABRESA</TitleWhiteLorge>
              <TitleWhiteSmall>Mussarela,Calabresa e Cebola</TitleWhiteSmall>
              <TitleLorgeYellow>GRANDE = R$:50,00</TitleLorgeYellow>
              <TitleLorgeYellow>MEDIA = R$:40,00</TitleLorgeYellow>
            </BlockTitle>
          </Container>
        </Bloc>

        <Bloc>
          <Container>
            <ContainerImg>
              <ImgContainer src={Pizzar} alt="" />
            </ContainerImg>
            <BlockTitle>
              <TitleWhiteLorge>CALABRESA</TitleWhiteLorge>
              <TitleWhiteSmall>Mussarela,Calabresa e Cebola</TitleWhiteSmall>
              <TitleLorgeYellow>GRANDE = R$:50,00</TitleLorgeYellow>
              <TitleLorgeYellow>MEDIA = R$:40,00</TitleLorgeYellow>
            </BlockTitle>
          </Container>

          <Container>
            <ContainerImg>
              <ImgContainer src={Pizzar} alt="" />
            </ContainerImg>
            <BlockTitle>
              <TitleWhiteLorge>CALABRESA</TitleWhiteLorge>
              <TitleWhiteSmall>Mussarela,Calabresa e Cebola</TitleWhiteSmall>
              <TitleLorgeYellow>GRANDE = R$:50,00</TitleLorgeYellow>
              <TitleLorgeYellow>MEDIA = R$:40,00</TitleLorgeYellow>
            </BlockTitle>
          </Container>
        </Bloc>

        <Bloc>
          <Container>
            <ContainerImg>
              <ImgContainer src={Pizzar} alt="" />
            </ContainerImg>
            <BlockTitle>
              <TitleWhiteLorge>CALABRESA</TitleWhiteLorge>
              <TitleWhiteSmall>Mussarela,Calabresa e Cebola</TitleWhiteSmall>
              <TitleLorgeYellow>GRANDE = R$:50,00</TitleLorgeYellow>
              <TitleLorgeYellow>MEDIA = R$:40,00</TitleLorgeYellow>
            </BlockTitle>
          </Container>

          <Container>
            <ContainerImg>
              <ImgContainer src={Pizzar} alt="" />
            </ContainerImg>
            <BlockTitle>
              <TitleWhiteLorge>CALABRESA</TitleWhiteLorge>
              <TitleWhiteSmall>Mussarela,Calabresa e Cebola</TitleWhiteSmall>
              <TitleLorgeYellow>GRANDE = R$:50,00</TitleLorgeYellow>
              <TitleLorgeYellow>MEDIA = R$:40,00</TitleLorgeYellow>
            </BlockTitle>
          </Container>
        </Bloc>
      </Content>
      <BlockBaseboard>
      <Link to="/pedidos">
        <Button type="submit">Ver pedidos</Button>
      </Link>
      </BlockBaseboard>
    </Block>
  )
}
export default Menu