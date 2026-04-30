import { StyleSheet } from "react-native";

const stylesButtons = StyleSheet.create({
    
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
  containerButtonBack: {
    position: "absolute",
    left: 15,
    top: 15,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",

  },
  textButtonBack: {
    fontFamily: "Arial, helvetica",
    fontSize: 12
  }
    
  });
export default stylesButtons