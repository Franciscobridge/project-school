import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Eye, ShieldCheck } from "lucide-react-native";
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

export default function CreateAccessKeyScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      {/* Mantendo o gradiente de "aura" das telas anteriores */}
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
          className="px-4"
          showsVerticalScrollIndicator={false}
        >
          <View className="relative mt-10 mx-auto">
            <Image
              source={require("../../../assets/images/logo-dark.png")}
              style={{ width: 345, height: 210 }}
              resizeMode="contain"
            />
            <Text className="text-foreground font-bold text-xl absolute bottom-12 left-7">
              APP
            </Text>
          </View>
          <View className="items-center mb-10">
            <Text className="text-xl font-bold text-foreground text-center">
              Crie sua Chave de Acesso
            </Text>
            <Text className="text-base text-foreground-muted text-center mt-4 leading-relaxed px-4">
              Sua chave será utilizada para entrar no aplicativo e autorizar
              operações com segurança.
            </Text>
          </View>

          {/* Inputs de Chave */}
          <View className="gap-6">
            {/* Nova Chave */}
            <View className="gap-2">
              <Text className="text-xs font-bold text-foreground-muted uppercase tracking-wider">
                Nova Chave de Acesso (6 dígitos)
              </Text>
              <View className="h-12 border border-border px-4 flex-row items-center rounded-md">
                <TextInput
                  placeholder="••••••"
                  placeholderTextColor="#555555"
                  keyboardType="numeric"
                  maxLength={6}
                  secureTextEntry
                  className="flex-1 text-foreground font-bold tracking-[10px]"
                />
                <TouchableOpacity>
                  <Eye size={20} color="#6B6B6B" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Confirmar Chave */}
            <View className="gap-2">
              <Text className="text-xs font-bold text-foreground-muted uppercase tracking-wider">
                Confirmar Chave de Acesso
              </Text>
              <View className="h-12 border border-border px-4 flex-row items-center rounded-md">
                <TextInput
                  placeholder="••••••"
                  placeholderTextColor="#555555"
                  keyboardType="numeric"
                  maxLength={6}
                  secureTextEntry
                  className="flex-1 text-foreground font-bold tracking-[10px]"
                />
                <TouchableOpacity>
                  <Eye size={20} color="#6B6B6B" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Card de Dica de Segurança */}
          <View className="mt-8 bg-surface border border-border p-3 rounded-xl flex-row items-center">
            <View className="mr-3">
              <ShieldCheck size={24} color="#E8252A" />
            </View>
            <View className="flex-1">
              <Text className="text-sm text-foreground font-bold">
                Dica de segurança
              </Text>
              <Text className="text-sm font-normal text-foreground-muted">
                Evite usar datas de nascimento ou sequências simples como
                123456.
              </Text>
            </View>
          </View>

          {/* Botão de Ação Final */}
          <View className="mt-10">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/(dashboard)/(tabs)/home")}
              className="h-12 bg-primary rounded-md flex-row items-center justify-center shadow-primary"
            >
              <Text className="text-white font-bold mr-2">
                Confirmar e Entrar
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
