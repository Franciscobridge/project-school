import { Benefit } from "@/components/benefit";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    // bg-background já está mapeado no seu config
    <View className="flex-1 bg-background relative px-4">
      <LinearGradient
        colors={["rgba(232, 37, 42, 0.15)", "transparent"]}
        className="absolute top-0 left-0 right-0 h-[45%]"
      />
      <SafeAreaView className="flex-1 px-screen-x justify-between pb-8">
        <View className="items-center mt-screen-t">
          <View className="relative mt-10">
            <Image
              source={require("../../../assets/images/logo-dark.png")}
              style={{ width: 345, height: 210 }}
              resizeMode="contain"
            />
            <Text className="text-foreground font-bold text-xl absolute bottom-12 left-7">
              APP
            </Text>
          </View>
          <View className="items-center px-4">
            <Text className="text-2xl font-bold text-foreground text-center tracking-tight">
              Sua energia sob <Text className="text-primary">controle</Text>
            </Text>

            <Text className="text-base text-foreground-muted font-medium text-center mt-4">
              Gerencie seu consumo de energia pré-paga de forma simples, rápida
              e transparente, onde quer que você esteja.
            </Text>
          </View>
        </View>
        <View className="gap-5 mt-10">
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/(onboarding)/get-number-contract")}
            className="h-12 bg-primary rounded-btn items-center justify-center shadow-primary rounded-md"
            style={{ elevation: 5 }}
          >
            <Text className="text-white font-bold">Começar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/auth/login")}
            activeOpacity={0.7}
            className="h-12 bg-transparent border border-border rounded-btn items-center justify-center rounded-md"
          >
            <Text className="text-foreground font-medium">
              Já tenho uma conta
            </Text>
          </TouchableOpacity>

          <View className="flex-row mt-15 items-center justify-center gap-8">
            <Benefit icon="zap" label="RÁPIDO" />
            <Benefit icon="shield" label="SEGURO" />
            <Benefit icon="check-circle" label="PRÁTICO" />
          </View>

          <Text className="text-xs text-foreground-dim text-center mt-8 px-4">
            Ao continuar, você concorda com nossos{" "}
            <Text className="underline text-foreground-muted font-medium">
              Termos de Uso
            </Text>{" "}
            e{" "}
            <Text className="underline text-foreground-muted font-medium">
              Política de Privacidade
            </Text>
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
