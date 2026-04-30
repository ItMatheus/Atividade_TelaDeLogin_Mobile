import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import stylesButtons from './src/styles/styleButtons';



import TopComponent from './src/components/Top.js';
import BottomComponent from './src/components/Bottom.js';



export default function App() {

  return (
    <View style={stylesButtons.container}>
    
    <TopComponent/>

    <BottomComponent/>
    
      
        


      <StatusBar style="auto" />
    </View>
  );
}


