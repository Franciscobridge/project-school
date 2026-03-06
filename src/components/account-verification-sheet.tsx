import {
  CheckCircle2,
  FileText,
  Mail,
  Phone,
  Shield,
  User,
  X,
} from "lucide-react-native";
import { useEffect, useRef } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";

type AccountVerificationSheetProps = {
  accountData?: {
    clientName: string;
    contractNumber: string;
    email: string;
    phone: string;
  };
  onCancel: () => void;
  onConfirm: () => void;
};

type FieldRowProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay: number;
  isLast?: boolean;
};

function FieldRow({ icon, label, value, delay, isLast }: FieldRowProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <>
      <Animated.View
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        className="flex-row items-center px-4 py-3"
      >
        {/* Icon */}
        <View className="w-8 h-8 rounded-[9px] bg-[#E8252A]/10 border border-[#E8252A]/20 items-center justify-center mr-3">
          {icon}
        </View>

        {/* Text */}
        <View className="flex-1">
          <Text className="text-[9px] font-bold text-gray-600 tracking-[0.8px] mb-0.5 uppercase">
            {label}
          </Text>
          <Text className="text-sm font-semibold text-gray-100 tracking-[0.1px]">
            {value || "—"}
          </Text>
        </View>
      </Animated.View>

      {/* Separator — hidden on last row */}
      {!isLast && <View className="h-px bg-white/5 ml-15 mr-4" />}
    </>
  );
}

export function AccountVerificationSheet({
  accountData,
  onCancel,
  onConfirm,
}: AccountVerificationSheetProps) {
  const headerFade = useRef(new Animated.Value(0)).current;
  const headerSlide = useRef(new Animated.Value(-8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerFade, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(headerSlide, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View className="flex-1 bg-[#131313]">
      {/* Header */}
      <Animated.View
        style={{
          opacity: headerFade,
          transform: [{ translateY: headerSlide }],
        }}
        className="items-center pt-5 pb-4 px-6"
      >
        {/* Shield badge */}
        <View className="w-10 h-10 rounded-xl bg-[#E8252A]/10 border border-[#E8252A]/25 items-center justify-center mb-3">
          <Shield size={18} color="#E8252A" strokeWidth={2} />
        </View>

        <Text className="text-lg font-bold text-gray-50 tracking-[0.2px] mb-0.5">
          Verificar Conta
        </Text>
        <Text className="text-xs text-gray-500 tracking-[0.1px]">
          Confirme os dados antes de prosseguir
        </Text>
      </Animated.View>

      {/* Header divider */}
      <View className="h-px bg-white/6 mx-5" />

      {/* Content */}
      <View className="flex-1 px-4 pt-4">
        {/* Card */}
        <View className="bg-[#1e1e1e] rounded-xl border border-white/[0.07] overflow-hidden mb-4">
          {/* Card top accent */}
          <View className="h-px bg-[#E8252A]/30" />

          <FieldRow
            icon={<User size={15} color="#E8252A" strokeWidth={2.5} />}
            label="Nome do Cliente"
            value={accountData?.clientName ?? ""}
            delay={80}
          />
          <FieldRow
            icon={<FileText size={15} color="#E8252A" strokeWidth={2.5} />}
            label="Número de Contrato"
            value={accountData?.contractNumber ?? ""}
            delay={160}
          />
          <FieldRow
            icon={<Mail size={15} color="#E8252A" strokeWidth={2.5} />}
            label="Email"
            value={accountData?.email ?? ""}
            delay={240}
          />
          <FieldRow
            icon={<Phone size={15} color="#E8252A" strokeWidth={2.5} />}
            label="Telefone"
            value={accountData?.phone ?? ""}
            delay={320}
            isLast
          />
        </View>

        {/* Buttons */}
        <View className="flex-row gap-2 pb-1">
          {/* Cancel */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={onCancel}
            className="flex-1 h-12 rounded-md bg-[#1e1e1e] border border-white/10 flex-row items-center justify-center gap-2"
          >
            <X size={16} color="#9ca3af" strokeWidth={2.5} />
            <Text className="text-gray-400 text-sm font-semibold tracking-[0.2px]">
              Cancelar
            </Text>
          </TouchableOpacity>

          {/* Confirm */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onConfirm}
            className="flex-1 h-12 rounded-md bg-[#E8252A] flex-row items-center justify-center gap-2 overflow-hidden"
          >
            <View className="absolute inset-0 bg-white/8" />
            <CheckCircle2 size={16} color="#ffffff" strokeWidth={2.5} />
            <Text className="text-white text-sm font-bold tracking-[0.3px]">
              Confirmar
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
