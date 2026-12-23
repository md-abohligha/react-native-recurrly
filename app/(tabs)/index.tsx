 import { Link } from "expo-router";
import { Text, View } from "react-native";
//import "./global.css";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-green-600 ">
        Welcome to Nativewind!
      </Text>
      <Link href ="/onboarding" className="mt-4 rounded bg-primary text-white
      p-4">go to boadrding</Link> 
      <Link href ="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white
      p-4">go to sign in</Link> 
      <Link href ="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white
      p-4">go to signup</Link> 
       <Link href = "/subscriptions/spotify">spotify</Link>
       <Link 
       href={{
           pathname: "/subscriptions/[id]",
           params: { id : "claud" },
       }}
       >
        claud max subscription
       </Link>
    </View>
  );
}