import { View,Text, TextInput, Pressable, Image } from "react-native"
import styleBottom from "../styles/stylesBottom"
import stylesContainers from "../styles/styleContainers"
import { useState } from "react"
import ButtonLoginComponent from "./ButtonLogin"

import facebookImg from "../img/Facebook_f_logo_(2019).svg.png"
import twitterImg from "../img/Logo_of_Twitter.svg.png"
import googleImg from "../img/Google__G__logo.svg.png"
import appleImg from "../img/747.png"
import { ImageBackground } from "react-native-web"


export default function BottomComponent() {
    const [email, setEmail] = useState("")
    const [password, setPassword]= useState("")

    return(
    <View style={[stylesContainers.bottom, styleBottom.formatacao]}>

      <Text style={[styleBottom.titulo]}>Welcome Back</Text>

      <TextInput style={[styleBottom.input]} placeholder='Enter email...' value={email} onChangeText={(value) => {setEmail(value)}}></TextInput>

      <TextInput style={[styleBottom.input]} 
     secureTextEntry={true} placeholder='Enter password...' value={password} onChangeText={(value) => {setPassword(value)}}></TextInput>
    
    <View style={styleBottom.supportInputs}>
        <Text style={styleBottom.textsSupport}>Remember Me</Text>
        <Pressable>
            <Text style={[styleBottom.textsSupport, styleBottom.textPassword]}>Forgot Password?</Text>
         </Pressable>
    </View>

    <Pressable style={styleBottom.botaoLogin} onPress={() => {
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
        <Text style={styleBottom.textBotao}>Sing In</Text>
     </Pressable>


        <View style={styleBottom.containerLinha}>
        <View style={styleBottom.linha}></View>
        <Text style={styleBottom.textInLine}>Sing in with</Text>
        <View style={styleBottom.linha}></View>
        </View>

        <View style={styleBottom.containerImgs}>
            <Pressable>
                <Image style={{width: 20, height:20}} source={facebookImg} ></Image>
            </Pressable>
            <Pressable>
                <Image style={{width:20, height:20}} source={twitterImg} ></Image>
            </Pressable>
            <Pressable>
                <Image style={{width:20, height:20}} source={googleImg} ></Image>
            </Pressable>
            <Pressable>
                <Image style={{width:20, height:20}} source={appleImg} ></Image>
            </Pressable>
        </View>

        <View style={styleBottom.containerTextFinal}>
            <Text style={[styleBottom.textOneFinal]}>Don't have an account?</Text>
            <Pressable>
            <Text style={[styleBottom.textSecondFinal]}>Sign Up</Text>
            </Pressable>
            
        </View>
        
     
    

      </View>
  
        
    )
}