 import { Link } from "expo-router";
import { Text, View } from "react-native";
//import "./global.css";
 
const signup =() => {
  return (
    <View>
      <Text>
        signup
      </Text>
      <Link href ="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white
       p-4">sign in</Link>
    </View>
  );
}
export default signup