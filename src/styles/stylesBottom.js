import { StyleSheet } from "react-native";

const styleBottom = StyleSheet.create({
    text: {
      fontFamily: "Arial, helvetica",
      fontSize: 20,
    },
    titulo: {
        fontWeight: "bold",
        fontSize: 30,
        marginBottom: 30,
        color: "#0F172A"
    },
    formatacao: {
        alignItems: 'center',
        textAlign: 'center',
    },
    input: {
        marginBottom: 20,
        padding: 10,
        borderColor: "#CBD5E1",
        borderBottomWidth: 0.2,
        width: "100%",
    },
    supportInputs: {
        flexDirection: "row",
        justifyContent: 'space-between',
        width: "95%",
    },
    textsSupport: {
        fontSize: 10,
    },
    textPassword:{
        color: 'blue',
        textDecorationColor: 'blue',
        textDecorationStyle: 'solid'
    },
    botaoLogin: {
        padding: 12,
        backgroundColor: "#2563EB",
        marginTop: 20,
        width: "100%",
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        borderBottomStartRadius: 10,
        borderBottomEndRadius: 10,
    },
    textBotao: {
        color: '#fff',
        textAlign: 'center',
    },
    containerLinha:{
        flexDirection: 'row',
        gap: 5,
        width: '100%',
        marginTop: 20,
        alignItems: 'center',
        justifyContent: "space-between"
    },
    linha: {
        height: 0.5,
        width: "35%",
        backgroundColor: 'lightgray',
    },
    textInLine: {
        color: 'lightgray',
        fontSize: 12,
    },
    containerImgs: {
        flexDirection: "row",
        gap: 35,
        marginTop: 20,
    },
    containerTextFinal: {
        flexDirection: "row",
        marginTop: 20,
        gap: 10,
    },
    textOneFinal: {
        color: "lightgray",
        fontSize: 12,
    },
    textSecondFinal: {
        color: "blue",
        fontSize: 12,
    }
    
  });
export default styleBottom