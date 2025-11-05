import { Block, BlockButton, BlockSubmit, BlockTitle, Button, ButtonConta, ButtonMenu, Container, ContainerTitle, Img, InputEmaileTelefone, InputPassword, Title, TitleLarge, TitleSmall } from "./styled"
import Pizzaria from "../../assets/pizza 3d png (1) 1.png"
import { Link } from "react-router-dom"

export function Inicio(){
  return(
    <Block>
      <Container>
        <Img src={Pizzaria} alt="" />
        <BlockTitle>
          <TitleLarge>Pizzaria</TitleLarge>
          <TitleSmall>Do</TitleSmall>
          <TitleLarge className="Big">Morro</TitleLarge>
        </BlockTitle>
      </Container>

      <BlockSubmit>
        <InputEmaileTelefone type="text" placeholder="Email ou telefone"/>
        <InputPassword type="password" placeholder="Senha"/>
        <Button type="submit">ENTRAR</Button>
      </BlockSubmit>
      
      <ContainerTitle>
        <Title>Esqueceu a senha?</Title>
      </ContainerTitle>

      <BlockButton>
        <ButtonConta type="submit">Criar nova conta</ButtonConta>
        <Link to="/menu">
          <ButtonMenu type="submit">MENU</ButtonMenu>
        </Link>
      </BlockButton>

    </Block>
  )
}
export default Inicio