import { View, ImageBackground } from "react-native"
import stylesContainers from "../styles/styleContainers"
import ButtonBack from "./ButtonBack"
import imgFundo from '../img/fundoTelaLogin.jpg'
export default function TopComponent() {
    return(
        <View style={stylesContainers.top}>

        <ImageBackground source={imgFundo} style={{width: "100%", height: "100%", flex: 1}}></ImageBackground>
        
        <ButtonBack/>
        
        </View>
    )
}