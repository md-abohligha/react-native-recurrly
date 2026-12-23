 import { useGlobalSearchParams } from "expo-router";
import { Text, View } from "react-native";
//import "./global.css";
 
const supscriptiondetails =() => {
    const {id} = useGlobalSearchParams <{ id: string }>();
  return (
    <View>
      <Text>
        supscription details: {id}
      </Text>
      <link href="/">go back</link>
    </View>
  );
}
export default supscriptiondetails