import { FancySpinner } from "@/components/fancy-spinner";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function Home() {
  const isNewUser = true;
  const router = useRouter();

  useEffect(() => {
    if (isNewUser) {
      router.push("/(onboarding)/initial");
    } else {
      router.push("/auth/login");
    }
  }, []);

  return (
    <View className="bg-background flex-1 items-center justify-center">
      <FancySpinner title="Carregando..." />
    </View>
  );
}
