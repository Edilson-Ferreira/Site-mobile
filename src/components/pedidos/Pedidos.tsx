import Perfil from "../perfil/Perfil"
import { Bloc, Block, BlockButton, BlockMaior, BlockMaisMenos, BlockMenos, BlockNumber, BlockValor, Button, Container, Content, ContentImg, ContentTitle, Img, Imgmais, ImgMenos,PizzarImg,Title, TitleNumber, TitleOne, TitleTwo, TitleValorOne, TitleValorTwo} from "./styled"
import menos from "../../assets/-.png"
import mais from "../../assets/+.png"
import morango from "../../assets/Mask group.png"
import calabresa from "../../assets/Pizza-de-calabresa 1.png"
import refrigerante from "../../assets/Refri.png"
import { Link } from "react-router-dom"
export function Pedidos(){
  return(
    <Block>
      <Perfil />
      <Title>Pedidos:</Title>

      <Container>
        <Content>
          <Bloc>
          <ContentImg>
            <Img src={morango} alt="" />
          </ContentImg>
            <ContentTitle>
              <TitleOne>Pizza Morango</TitleOne>
              <TitleTwo>R$50,00</TitleTwo>
            </ContentTitle>
          </Bloc>

          <BlockNumber>
            <TitleNumber>1</TitleNumber>
            <BlockMaisMenos>
              <BlockMenos>
                <ImgMenos src={menos} alt="" />
              </BlockMenos>
              <BlockMaior>
                <Imgmais src={mais} alt="" />
              </BlockMaior>
            </BlockMaisMenos>
          </BlockNumber>
        </Content>

        <Content>
          <Bloc>
          <ContentImg>
            <PizzarImg src={calabresa} alt="" />
          </ContentImg>
            <ContentTitle>
              <TitleOne>Pizza Calabresa</TitleOne>
              <TitleTwo>R$50,00</TitleTwo>
            </ContentTitle>
          </Bloc>

          <BlockNumber>
            <TitleNumber>1</TitleNumber>
            <BlockMaisMenos>
              <BlockMenos>
                <ImgMenos src={menos} alt="" />
              </BlockMenos>
              <BlockMaior>
                <Imgmais src={mais} alt="" />
              </BlockMaior>
            </BlockMaisMenos>
          </BlockNumber>
        </Content>


        <Content>
          <Bloc>
          <ContentImg>
            <PizzarImg src={refrigerante} alt="" />
          </ContentImg>
            <ContentTitle>
              <TitleOne>Pizza Calabresa</TitleOne>
              <TitleTwo>R$50,00</TitleTwo>
            </ContentTitle>
          </Bloc>

          <BlockNumber>
            <TitleNumber>1</TitleNumber>
            <BlockMaisMenos>
              <BlockMenos>
                <ImgMenos src={menos} alt="" />
              </BlockMenos>
              <BlockMaior>
                <Imgmais src={mais} alt="" />
              </BlockMaior>
            </BlockMaisMenos>
          </BlockNumber>
        </Content>
      </Container>

      <BlockValor>
        <TitleValorOne>Valor=</TitleValorOne>
        <TitleValorTwo>R$115,00</TitleValorTwo>
      </BlockValor>

      <BlockButton>
      <Link to="/pagar">
        <Button type="submit">Pagar</Button>
       </Link>
      </BlockButton>
    </Block>
  )
}
export default Pedidos