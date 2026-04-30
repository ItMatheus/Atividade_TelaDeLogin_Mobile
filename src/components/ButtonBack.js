import { View,Text, Image } from "react-native"
import styleButtons from "../styles/styleButtons"

import imgBack from '../img/left-arrow-icon-on-transparent-background-free-png.webp'
export default function ButtonBack() {
    return(
        <View style={styleButtons.containerButtonBack}>
        <Image style={{width:12, height:12}} source={imgBack}/>
        <Text style={styleButtons.textButtonBack}>Back</Text>
        </View>
    )
}