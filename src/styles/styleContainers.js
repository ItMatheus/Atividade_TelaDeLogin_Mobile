import { StyleSheet } from "react-native";

const stylesContainers = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
    top: {
      width: "100%",
      height: "80%",
      borderTopRightRadius: 30,
      borderTopLeftRadius: 30,
      position: 'relative',
      zIndex: 8,
    },
    bottom: {
      width: "100%",
      height: "70%",
      bottom: 0,
      backgroundColor: "#fff",
      padding: 20,
      borderTopRightRadius: 30,
      borderTopLeftRadius: 30,
      position: 'absolute',
      zIndex: 10,
    }
    
  });
export default stylesContainers