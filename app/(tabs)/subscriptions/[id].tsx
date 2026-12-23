 import { Link, useGlobalSearchParams } from "expo-router";
import { Text, View } from "react-native";


//import "./global.css";
 
const subscriptiondetails =() => {
    const {id} = useGlobalSearchParams <{ id: string }>();
  return (
    <View>
      <Text>
        subscription details: {id}
      </Text>
      <Link href="/">go back</Link>
    </View>
  );
}
export default subscriptiondetails