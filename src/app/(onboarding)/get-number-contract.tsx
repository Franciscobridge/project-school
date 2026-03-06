import { AccountVerificationSheet } from "@/components/account-verification-sheet";
import {
  CustomBottomSheetWithRef,
  useCustomBottomSheetWithRef,
} from "@/components/custom/bottom-sheet";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { HelpCircle } from "lucide-react-native";
import React, { useState } from "react";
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

export default function LinkCounterScreen() {
  const [contractNumber, setContractNumber] = useState("");
  const router = useRouter();
  const [bottomSheetRef, openBottomSheet, closeBottomSheet] =
    useCustomBottomSheetWithRef();

  // Dados fictícios da conta (em um caso real, viriam de uma API)
  const [accountData] = useState({
    clientName: "João Silva",
    contractNumber: "123456789",
    email: "joao.silva@email.com",
    phone: "+351 912 345 678",
  });

  const handleContinue = () => {
    if (contractNumber.trim()) {
      // Aqui você faria uma chamada à API para buscar os dados da conta
      openBottomSheet();
    }
  };

  const handleCancelVerification = () => {
    closeBottomSheet();
    setContractNumber("");
  };

  const handleConfirmAccount = () => {
    closeBottomSheet();
    router.push("/(onboarding)/create-access-key");
    console.log("Conta confirmada:", contractNumber);
  };

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={["rgba(232, 37, 42, 0.15)", "transparent"]}
        className="absolute top-0 left-0 right-0 h-[45%]"
      />

      {/* nav */}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          className="px-4"
          showsVerticalScrollIndicator={false}
        >
          {/* Títulos */}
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
          <View className="items-center mb-10">
            <Text className="text-2xl font-bold text-foreground text-center">
              Vincular sua conta
            </Text>
            <Text className="text-base text-foreground-muted text-center mt-3 leading-relaxed w-[87%]">
              Insira o número do contrato para começar a gerir o seu consumo.
            </Text>
          </View>
          <View className="gap-2">
            <Text className="text-base font-bold text-foreground">
              Número de Contrato
            </Text>
            <View className="h-12 border border-border px-4 flex-row items-center rounded-md">
              <TextInput
                placeholder="Ex: 123456789"
                placeholderTextColor="#555555"
                keyboardType="numeric"
                value={contractNumber}
                onChangeText={setContractNumber}
                className="flex-1 text-foreground text-base font-sans"
              />
            </View>

            <TouchableOpacity className="flex-row items-center justify-center mt-6 gap-2">
              <Text className="text-link font-bold text-base">
                Onde encontrar o número?
              </Text>
              <HelpCircle size={18} color="#E8252A" />
            </TouchableOpacity>
          </View>

          <View className="mt-8">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleContinue}
              className="h-12 bg-primary rounded-md items-center justify-center shadow-primary"
            >
              <Text className="text-white font-bold">Continuar</Text>
            </TouchableOpacity>

            <Text className="text-foreground-dim text-center text-xs mt-6">
              Ao continuar, você concorda com os{" "}
              <Text className="text-foreground-muted">Termos de Serviço.</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <CustomBottomSheetWithRef
        bottomSheetModalRef={bottomSheetRef}
        renderContent={() => (
          <AccountVerificationSheet
            accountData={accountData}
            onCancel={handleCancelVerification}
            onConfirm={handleConfirmAccount}
          />
        )}
        modalProps={{
          backgroundColor: "#1a1a1a",
          enablePanDownToClose: true,
          enableSafePaddingBottom: true,
        }}
      />
    </View>
  );
}
