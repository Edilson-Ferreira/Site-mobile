import seta from "../../assets/Group 7.png"
import perfil from "../../assets/Group 44.png"
import { BlockOne, BlockOneImg, BlockTwo, BlockTwoImg, Container, Header, Title } from "./styled"
import { Link } from "react-router-dom"

export function Perfil(){
  return(
    <Header>
        <Container>
          <BlockOne>
          <Link to="/">
            <BlockOneImg src={seta} alt="" />
            </Link>
          </BlockOne>
          <BlockTwo>
            <BlockTwoImg src={perfil} alt="" />
          </BlockTwo>
        </Container>
        <Title>Pizzaria do Morro</Title>
      </Header>
  )
}
export default Perfil