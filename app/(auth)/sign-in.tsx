 import { Link } from "expo-router";
import { Text, View } from "react-native";
//import "./global.css";
 
const signin =() => {
  return (
    <View>
      <Text>
        signin
      </Text>
      <Link href ="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white
       p-4">create account</Link>
    </View>
  );
}
export default signin