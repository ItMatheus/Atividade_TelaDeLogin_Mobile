import { View,Text, Pressable } from "react-native"
import stylesButtons from "../styles/styleButtons"

export default function ButtonLoginComponent() {
    return(
        <View>
            {/* <Pressable style={stylesButtons.botaoLogin} onPress={() => {
        console.log(email)
        console.log(password)
        if(email !== "admin"){
            alert("Não foi possível enviar, email/usuário incorreto!")
        }else if(password !== "1234"){
            alert("Não foi possível entrar, senha incorreta")
        }else if(password === "1234" && email === "admin"){
            alert("Cadastro deu certo! Entrando...")
        }else if(email === undefined || password === undefined){
            alert("Preencha os campos!")
        }
        
     }}>
        <Text style={stylesButtons.textBotao}>Sing In</Text>
     </Pressable> */}
      </View>
    )
}