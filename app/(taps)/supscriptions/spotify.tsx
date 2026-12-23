import { Link } from "expo-router";
import { Text, View } from "react-native";

const Spotify = () => {
  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text className="text-xl font-bold">Spotify Subscription99
</Text>
      <Link href="/" className="text-blue-600">
        go back
      </Link>
    </View>
  );
};

export default Spotify;
