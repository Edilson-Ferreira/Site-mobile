import Perfil from "../perfil/Perfil"
import { Block, BlockCartao, BlockCinza, BlockImgOne, BlockImgTwo, Blockne, BlockTitle, BlockValor, BlockVisa, Bloquinho, BloquinhoTwo, BloquinhoTwoInput, BloquinhoTwoLabel, Button, Container, ContainerOne, ContainerThree, ContainerTwo, Contaniner, ContentOne, ContentOneInput, ContentOneLabel, ContentTwo, ContentTwoInput, ContentTwoLabel, ImgBlockOne, ImgBlockTwo, ImgContainerOne, ImgContainerThree, ImgContainerTwo, ImgX, InputCartao, LabelCartao, LogoVisa, Title, TitleBlock, ValorOne, ValorTwo } from "./styled"
import ImgOne from "../../assets/Rectangle 7.png"
import ImgTwo from "../../assets/Mask group1.png"
import ImgThree from "../../assets/Mask group2.png"
import x from "../../assets/Group 27.png"
import visa from "../../assets/kisspng-logo-brand-visa-font-visa-logo-5b5026e335bf43 1.png"
import amarelo from "../../assets/Rectangle 24.png"
import preto from "../../assets/Rectangle 25.png"


export function Pagar(){
  return(
    <Block>
    <Perfil />
    <BlockTitle>
      <TitleBlock>Pagamento:</TitleBlock>
    </BlockTitle>

      <ImgX src={x} alt="" />
    <Container>
      <ContainerOne>
        <ImgContainerOne src={ImgOne} alt="" />
      </ContainerOne>
      <ContainerTwo>
        <ImgContainerTwo src={ImgTwo} alt="" />
      </ContainerTwo>
      <ContainerThree>
        <ImgContainerThree src={ImgThree} alt="" />
      </ContainerThree>
    </Container>

    <BlockCinza>
      <BlockValor>
        <ValorOne>Total:</ValorOne>
        <ValorTwo>R$115,00</ValorTwo>
      </BlockValor>
    <BlockCartao>
      <LabelCartao htmlFor="">n Cartão</LabelCartao>
      <InputCartao type="text"  placeholder="xxxx xxxx xxxx xxxx"/>
      <BlockVisa>
        <LogoVisa src={visa} alt="" />
      </BlockVisa>
    </BlockCartao>

    <Bloquinho>
      <ContentOne>
        <ContentOneLabel htmlFor="">Validade</ContentOneLabel>
        <ContentOneInput type="text" name="" id="" placeholder="mes/ano"/>
      </ContentOne>

      <ContentTwo>
        <ContentTwoLabel htmlFor="">CVV</ContentTwoLabel>
        <ContentTwoInput type="text" name="" id="" placeholder="xxx"/>
      </ContentTwo>
    </Bloquinho>

    <BloquinhoTwo>
      <BloquinhoTwoLabel htmlFor="">Nome no cartao</BloquinhoTwoLabel>
      <BloquinhoTwoInput type="text" placeholder="seu nome..."/>
    </BloquinhoTwo>

    <Contaniner>
      <Title>Salvar cartao:</Title>
      <Blockne>
        <BlockImgOne><ImgBlockOne src={amarelo} alt="" /></BlockImgOne>
        <BlockImgTwo><ImgBlockTwo src={preto} alt="" /></BlockImgTwo>
      </Blockne>
    </Contaniner>

      <Button type="submit">Confirmar</Button>
    </BlockCinza>
    </Block>
  )
}
export default Pagar