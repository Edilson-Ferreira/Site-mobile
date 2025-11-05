import { Bloc, BlockImg, BlockSeta, Container, Content, ContentTitle, HeaderImg, Img, ImgHeader, ImgSeta, InputContent } from "./styled"
import Perfil from "../../assets/Group 44.png" 
import Lupa from "../../assets/kisspng-computer-icons-android-desktop-wallpaper-clip-art-search-button-5ac4b98d1a0b17 1.png"
import seta from "../../assets/Group 7.png"
import { Link } from "react-router-dom"

interface HeaderProps {
  tirar?: boolean;
  font?: React.CSSProperties; 
}


export function Header({ tirar, font }: HeaderProps){
  return(
    <Container>
    <HeaderImg>
    {!tirar && ( // Se tirar for false ou undefined, mostra a seta
      <BlockSeta>
        <Link to="/menu">
          <ImgSeta src={seta} alt="" />
        </Link>
      </BlockSeta>
    )}
      <ImgHeader style={font} src={Perfil} alt="" />
    </HeaderImg>
    <Content>
      <ContentTitle>Pizzaria do Morro</ContentTitle>
      <Bloc>
        <BlockImg>
          <Img src={Lupa} alt="" />
        </BlockImg>
        <InputContent type="text" name="" id="" placeholder="buscar..."/>
      </Bloc>
    </Content>

  </Container>
  )
}
export default Header