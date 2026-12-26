import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      className="flex-1 justify-center bg-[#f4f3ee]"
      style={{ paddingHorizontal: 20, paddingVertical: 24 }}
    >
      <Text className="text-xl font-bold text-center text-[#16a34a]">
        Welcome to Nativewind!
      </Text>

      <Link
        href="/onboarding"
        className="mt-4 w-full rounded bg-[#081126] p-4 text-center text-white"
      >
        Go to Onboarding
      </Link>

      <Link
        href="/(auth)/sign-in"
        className="mt-4 w-full rounded bg-[#081126] p-4 text-center text-white"
      >
        Go to Sign in
      </Link>

      <Link
        href="/(auth)/sign-up"
        className="mt-4 w-full rounded bg-[#081126] p-4 text-center text-white"
      >
        Go to Sign up
      </Link>

      <Link href="/subscriptions/spotify" className="mt-4 text-center">
        Spotify Subscription
      </Link>

      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
        className="mt-2 text-center"
      >
        Claude Max Subscription
      </Link>
    </SafeAreaView>
  );
}
