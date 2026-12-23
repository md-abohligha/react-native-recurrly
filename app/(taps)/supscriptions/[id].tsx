 import { Link, useGlobalSearchParams } from "expo-router";
import { Text, View } from "react-native";


//import "./global.css";
 
const supscriptiondetails =() => {
    const {id} = useGlobalSearchParams <{ id: string }>();
  return (
    <View>
      <Text>
        supscription details: {id}
      </Text>
      <Link href="/">go back</Link>
    </View>
  );
}
export default supscriptiondetails