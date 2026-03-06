import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Fingerprint, Lock } from "lucide-react-native";
import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={["rgba(232, 37, 42, 0.15)", "transparent"]}
        className="absolute top-0 left-0 right-0 h-[45%]"
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          className="px-4 pt-screen-t"
        >
          <View className="mb-10">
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
            <Text className="text-2xl font-bold text-foreground text-center">
              Bem-vindo de volta
            </Text>
            <Text className="text-base text-foreground-muted mt-2 text-center">
              Gerencie seu consumo de energia de forma inteligente.
            </Text>
          </View>
          <View className="gap-6">
            <View className="gap-2">
              <Text className="text-base font-bold text-foreground">
                Número de Contrato
              </Text>
              <View className="h-12 border border-border px-4 flex-row items-center rounded-md">
                <TextInput
                  placeholder="Insira o número de contrato"
                  placeholderTextColor="#555555"
                  keyboardType="numeric"
                  className="flex-1 text-foreground text-base font-sans"
                />
              </View>
            </View>
            <View className="gap-2">
              <Text className="text-base font-bold text-foreground">
                Chave secreta
              </Text>
              <View className="h-12 border border-border px-4 flex-row items-center rounded-md">
                <TextInput
                  placeholder="Insira sua chave"
                  placeholderTextColor="#555555"
                  secureTextEntry
                  className="flex-1 text-foreground text-base font-sans"
                />
                <Lock size={20} color="#6B6B6B" />
              </View>
              <TouchableOpacity className="self-end mt-1">
                <Text className="text-link font-semibold text-sm">
                  Esqueceu o PIN?
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View className="mt-10 gap-5">
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => router.push("/(dashboard)/home")}
              className="h-12 bg-primary rounded-md items-center justify-center shadow-primary"
              style={{ elevation: 4 }}
            >
              <Text className="text-white font-bold">Entrar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.5}
              className="h-12 border border-border rounded-md flex-row items-center justify-center gap-3"
            >
              <Fingerprint size={22} color="#9A9A9A" />
              <Text className="text-foreground font-medium text-base">
                Entrar com Biometria
              </Text>
            </TouchableOpacity>
          </View>
          <View className="mt-auto mb-6 flex-row justify-center gap-1">
            <Text className="text-foreground-muted text-sm font-sans">
              Não tem uma conta?
            </Text>
            <TouchableOpacity>
              <Text className="text-link font-bold text-sm">Cadastre-se</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
