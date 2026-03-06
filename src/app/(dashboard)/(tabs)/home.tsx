import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ── Helpers ─────────────────────────────────────────────────────────────────

function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <View
      className={`bg-surface/70 border border-white/[0.07] rounded-xl ${className}`}
    >
      {children}
    </View>
  );
}

function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionColor = "#E8252A",
}: {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionColor?: string;
}) {
  return (
    <View className="flex-row justify-between items-center px-5 pb-2 pt-1">
      <View>
        <Text className="text-white text-base font-bold">{title}</Text>
        {subtitle && (
          <Text className="text-gray-500 text-[10px] font-medium mt-0.5">
            {subtitle}
          </Text>
        )}
      </View>
      {actionLabel && (
        <TouchableOpacity activeOpacity={0.7}>
          <Text
            style={{ color: actionColor }}
            className="text-xs font-semibold"
          >
            {actionLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ── Weekly chart bars ────────────────────────────────────────────────────────

const DAYS = [
  { label: "Seg", pct: 40, kwh: "3.2" },
  { label: "Ter", pct: 60, kwh: "4.8" },
  { label: "Qua", pct: 35, kwh: "2.8" },
  { label: "Qui", pct: 85, kwh: "6.8" },
  { label: "Sex", pct: 100, kwh: "8.0", active: true },
  { label: "Sab", pct: 70, kwh: "5.6" },
  { label: "Dom", pct: 45, kwh: "3.6" },
];

function ChartBar({
  pct,
  label,
  delay,
  active,
}: {
  pct: number;
  label: string;
  delay: number;
  active?: boolean;
}) {
  const heightAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(heightAnim, {
      toValue: pct,
      duration: 600,
      delay,
      useNativeDriver: false,
    }).start();
  }, [pct, delay]);

  const opacity = active
    ? 1
    : pct >= 80
      ? 0.8
      : pct >= 60
        ? 0.6
        : pct >= 40
          ? 0.4
          : 0.25;

  return (
    <View className="flex-1 items-center gap-1.5" style={{ height: 96 }}>
      <View className="flex-1 w-full justify-end">
        <Animated.View
          style={{
            height: heightAnim.interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            }),
            backgroundColor: active ? "#E8252A" : `rgba(232,38,45,${opacity})`,
            borderTopLeftRadius: 5,
            borderTopRightRadius: 5,
            ...(active
              ? { shadowColor: "#E8252A", shadowOpacity: 0.6, shadowRadius: 8 }
              : {}),
          }}
        />
      </View>
      <Text
        className={`text-[9px] font-bold uppercase ${active ? "text-white" : "text-gray-500"}`}
      >
        {label}
      </Text>
    </View>
  );
}

// ── Donut-style usage ring (SVG-free, using borders) ─────────────────────────

function UsageRing({
  pct,
  label,
  value,
}: {
  pct: number;
  label: string;
  value: string;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, []);

  // Visual ring using border trick
  const size = 72;
  return (
    <View className="items-center gap-1.5">
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 5,
          borderColor: "rgba(232,38,45,0.15)",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Filled arc simulation using rotated views */}
        <View
          style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 5,
            borderColor: "transparent",
            borderTopColor: "#E8252A",
            borderRightColor: pct > 25 ? "#E8252A" : "transparent",
            borderBottomColor: pct > 50 ? "#E8252A" : "transparent",
            borderLeftColor: pct > 75 ? "#E8252A" : "transparent",
            transform: [{ rotate: "-45deg" }],
          }}
        />
        <Text className="text-white text-sm font-bold">{pct}%</Text>
      </View>
      <Text className="text-white text-xs font-bold">{value}</Text>
      <Text className="text-gray-500 text-[9px] font-medium uppercase tracking-wide">
        {label}
      </Text>
    </View>
  );
}

// ── Alert Item ───────────────────────────────────────────────────────────────

function AlertItem({
  icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  time,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
  time: string;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className="flex-row items-center gap-3 px-4 py-3 border-b border-white/[0.05]"
    >
      <View
        style={{ backgroundColor: iconBg }}
        className="w-9 h-9 rounded-xl items-center justify-center"
      >
        <MaterialIcons name={icon} size={18} color={iconColor} />
      </View>
      <View className="flex-1">
        <Text className="text-white text-sm font-semibold">{title}</Text>
        <Text className="text-gray-500 text-[11px] mt-0.5">{subtitle}</Text>
      </View>
      <Text className="text-gray-600 text-[10px] font-medium">{time}</Text>
    </TouchableOpacity>
  );
}

// ── History Transaction Item ─────────────────────────────────────────────────

function HistoryItem({
  icon,
  title,
  subtitle,
  amount,
  amountColor,
  date,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  title: string;
  subtitle: string;
  amount: string;
  amountColor: string;
  date: string;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className="flex-row items-center gap-3 px-4 py-3 border-b border-white/[0.05]"
    >
      <View className="bg-primary/10 w-9 h-9 rounded-xl items-center justify-center">
        <MaterialIcons name={icon} size={17} color="#E8252A" />
      </View>
      <View className="flex-1">
        <Text className="text-white text-sm font-semibold">{title}</Text>
        <Text className="text-gray-500 text-[11px] mt-0.5">{subtitle}</Text>
      </View>
      <View className="items-end">
        <Text style={{ color: amountColor }} className="text-sm font-bold">
          {amount}
        </Text>
        <Text className="text-gray-600 text-[10px] mt-0.5">{date}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function DashboardScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View className="flex-1 bg-[#131313]">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        >
          <View className="px-4 py-2">
            <View className="relative overflow-hidden rounded-xl bg-surface/70 border border-white/[0.07] p-5">
              <View className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#E8252A]/5" />
              <View className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-[#E8252A]/3" />

              <View className="relative z-10 gap-4">
                <View className="flex-row justify-between items-start">
                  <View>
                    <Text className="text-gray-400 text-xs font-medium mb-1">
                      Saldo Atual • ENDE Prepaid
                    </Text>
                    <Text className="text-white text-3xl font-bold tracking-tight">
                      AOA 2.350,00
                    </Text>
                  </View>
                  <View className="bg-primary/10 p-2 rounded-lg">
                    <MaterialIcons name="bolt" size={20} color="#E8252A" />
                  </View>
                </View>

                <View className="gap-1.5">
                  <View className="flex-row justify-between items-end">
                    <Text className="text-gray-400 text-xs">
                      Consumo de Energia
                    </Text>
                    <Text className="text-white text-xs font-semibold">
                      150 kWh restantes
                    </Text>
                  </View>
                  <View className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                    <View className="h-full bg-primary rounded-full w-[65%]" />
                  </View>
                  <View className="flex-row justify-between pt-0.5">
                    <Text className="text-gray-600 text-[9px] font-bold uppercase tracking-widest">
                      Crítico
                    </Text>
                    <Text className="text-gray-600 text-[9px] font-bold uppercase tracking-widest">
                      Estável
                    </Text>
                    <Text className="text-gray-600 text-[9px] font-bold uppercase tracking-widest">
                      65% Disponível
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.8}
                  className="w-full bg-primary h-11 rounded-md items-center justify-center flex-row gap-2 overflow-hidden"
                >
                  <View className="absolute inset-0 bg-white/[0.07]" />
                  <MaterialIcons name="add-card" size={18} color="#ffffff" />
                  <Text className="text-white font-bold text-sm">
                    Recarregar Agora
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* ── Live Stats Grid ─────────────────────────────────────── */}
          <View className="flex-row gap-3 px-5 py-3">
            <Card className="flex-1 p-4 gap-2.5">
              <View className="flex-row items-center justify-between">
                <MaterialIcons name="speed" size={20} color="#E8252A" />
                <View
                  className="w-2 h-2 rounded-full bg-[#E8252A]"
                  style={{
                    shadowColor: "#E8252A",
                    shadowOpacity: 0.8,
                    shadowRadius: 4,
                  }}
                />
              </View>
              <View>
                <Text className="text-gray-400 text-[10px] font-medium">
                  Potência Atual
                </Text>
                <Text className="text-white text-xl font-bold mt-0.5">
                  1.24 kW
                </Text>
              </View>
              <View className="flex-row items-center gap-0.5">
                <MaterialIcons name="trending-up" size={12} color="#4ade80" />
                <Text className="text-green-400 text-[10px] font-medium">
                  +0.2kW hoje
                </Text>
              </View>
            </Card>

            <Card className="flex-1 p-4 gap-2.5">
              <MaterialIcons name="payments" size={20} color="#E8252A" />
              <View>
                <Text className="text-gray-400 text-[10px] font-medium">
                  Custo Estimado
                </Text>
                <Text className="text-white text-xl font-bold mt-0.5">
                  AOA 180,00
                </Text>
              </View>
              <View className="flex-row items-center gap-0.5">
                <MaterialIcons name="trending-down" size={12} color="#E8252A" />
                <Text className="text-[#E8252A] text-[10px] font-medium">
                  -AOA 15 vs ont.
                </Text>
              </View>
            </Card>
          </View>

          {/* ── Weekly Consumption Chart ────────────────────────────── */}
          <SectionHeader
            title="Consumo Semanal"
            subtitle="Últimos 7 dias"
            actionLabel="Últimos 7 dias"
            actionColor="#E8252A"
          />
          <View className="px-4 pb-2">
            <Card className="p-4">
              {/* Chart total */}
              <View className="flex-row justify-between items-center mb-4">
                <View>
                  <Text className="text-gray-400 text-[10px] font-medium">
                    Total da Semana
                  </Text>
                  <Text className="text-white text-lg font-bold">34.8 kWh</Text>
                </View>
                <View className="items-end">
                  <View className="flex-row items-center gap-1">
                    <MaterialIcons
                      name="trending-up"
                      size={14}
                      color="#4ade80"
                    />
                    <Text className="text-green-400 text-xs font-semibold">
                      +12% vs semana anterior
                    </Text>
                  </View>
                  <Text className="text-gray-600 text-[10px] mt-0.5">
                    Média: 4.97 kWh/dia
                  </Text>
                </View>
              </View>

              {/* Bars */}
              <View className="flex-row gap-2" style={{ height: 96 }}>
                {DAYS.map((d, i) => (
                  <ChartBar
                    key={d.label}
                    pct={d.pct}
                    label={d.label}
                    delay={i * 80}
                    active={d.active}
                  />
                ))}
              </View>

              {/* Peak info */}
              <View className="mt-3 pt-3 border-t border-white/[0.05] flex-row gap-4">
                <View className="flex-row items-center gap-1.5">
                  <View className="w-2 h-2 rounded-full bg-primary" />
                  <Text className="text-gray-500 text-[10px]">
                    Pico: Sex 8.0 kWh
                  </Text>
                </View>
                <View className="flex-row items-center gap-1.5">
                  <View className="w-2 h-2 rounded-full bg-gray-700" />
                  <Text className="text-gray-500 text-[10px]">
                    Mín: Qua 2.8 kWh
                  </Text>
                </View>
              </View>
            </Card>
          </View>

          {/* ── Usage Breakdown ─────────────────────────────────────── */}
          <SectionHeader title="Distribuição de Consumo" subtitle="Este mês" />
          <View className="px-4 pb-2">
            <Card className="p-4">
              <View className="flex-row justify-around">
                <UsageRing pct={38} label="Iluminação" value="45 kWh" />
                <UsageRing pct={52} label="Climatiz." value="62 kWh" />
                <UsageRing pct={25} label="Outros" value="30 kWh" />
              </View>

              {/* Legend bars */}
              <View className="mt-4 gap-2">
                {[
                  { label: "Iluminação", pct: 38, color: "#E8252A" },
                  {
                    label: "Climatização",
                    pct: 52,
                    color: "rgba(232,38,45,0.6)",
                  },
                  { label: "Outros", pct: 25, color: "rgba(232,38,45,0.3)" },
                ].map((item) => (
                  <View key={item.label} className="gap-1">
                    <View className="flex-row justify-between">
                      <Text className="text-gray-400 text-[10px]">
                        {item.label}
                      </Text>
                      <Text className="text-gray-400 text-[10px]">
                        {item.pct}%
                      </Text>
                    </View>
                    <View className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                      <View
                        style={{
                          height: "100%",
                          width: `${item.pct}%`,
                          backgroundColor: item.color,
                          borderRadius: 99,
                        }}
                      />
                    </View>
                  </View>
                ))}
              </View>
            </Card>
          </View>

          {/* ── Monthly Total ───────────────────────────────────────── */}
          <View className="px-4 pb-2">
            <Card className="p-4">
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center gap-3">
                  <View className="bg-primary/10 w-10 h-10 rounded-xl items-center justify-center">
                    <MaterialIcons
                      name="calendar-today"
                      size={18}
                      color="#E8252A"
                    />
                  </View>
                  <View>
                    <Text className="text-gray-400 text-[10px] font-medium">
                      Total do Mês (Julho)
                    </Text>
                    <Text className="text-white text-xl font-bold">
                      AOA 12.450,00
                    </Text>
                  </View>
                </View>
                <View className="items-end gap-0.5">
                  <View className="flex-row items-center gap-1 bg-green-500/10 px-2 py-1 rounded-lg">
                    <MaterialIcons
                      name="trending-down"
                      size={12}
                      color="#4ade80"
                    />
                    <Text className="text-green-400 text-xs font-bold">
                      -12%
                    </Text>
                  </View>
                  <Text className="text-gray-600 text-[9px]">vs Junho</Text>
                </View>
              </View>

              {/* Mini monthly progress */}
              <View className="mt-3 pt-3 border-t border-white/[0.05] gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-gray-500 text-[10px]">
                    Progresso do mês
                  </Text>
                  <Text className="text-gray-400 text-[10px] font-semibold">
                    18 / 31 dias
                  </Text>
                </View>
                <View className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <View className="h-full bg-primary/70 rounded-full w-[58%]" />
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-gray-600 text-[9px]">
                    Projeção: AOA 21.465,00
                  </Text>
                  <Text className="text-gray-600 text-[9px]">58% do mês</Text>
                </View>
              </View>
            </Card>
          </View>

          {/* ── Quick Actions ───────────────────────────────────────── */}
          <SectionHeader title="Ações Rápidas" />
          <View className="px-4 pb-2">
            <View className="flex-row gap-3">
              {[
                { icon: "bolt" as const, label: "Ver Medidor" },
                { icon: "receipt" as const, label: "Faturas" },
                { icon: "share" as const, label: "Partilhar" },
                { icon: "support-agent" as const, label: "Suporte" },
              ].map((action) => (
                <TouchableOpacity
                  key={action.label}
                  activeOpacity={0.7}
                  className="flex-1 items-center gap-2 bg-white/[0.04] border border-white/[0.06] rounded-xl py-3"
                >
                  <View className="bg-primary/10 w-9 h-9 rounded-xl items-center justify-center">
                    <MaterialIcons
                      name={action.icon}
                      size={18}
                      color="#E8252A"
                    />
                  </View>
                  <Text className="text-gray-400 text-[9px] font-semibold uppercase tracking-wide text-center">
                    {action.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* ── Recent Alerts ───────────────────────────────────────── */}
          <SectionHeader
            title="Alertas Recentes"
            actionLabel="Ver todos"
            actionColor="#E8252A"
          />
          <View className="px-4 pb-2">
            <Card className="overflow-hidden">
              <AlertItem
                icon="warning-amber"
                iconBg="rgba(234,179,8,0.12)"
                iconColor="#eab308"
                title="Saldo Baixo"
                subtitle="Recarregue para evitar corte"
                time="10:45"
              />
              <AlertItem
                icon="add-card"
                iconBg="rgba(74,222,128,0.12)"
                iconColor="#4ade80"
                title="Recarga Efetuada"
                subtitle="AOA 5.000,00 adicionados"
                time="Ontem"
              />
              <AlertItem
                icon="electric-bolt"
                iconBg="rgba(232,38,45,0.12)"
                iconColor="#E8252A"
                title="Consumo Elevado"
                subtitle="Acima da média nas últimas 2h"
                time="09:12"
              />
              <TouchableOpacity
                activeOpacity={0.7}
                className="flex-row items-center justify-center gap-1.5 py-3"
              >
                <Text className="text-gray-500 text-xs font-semibold">
                  Ver histórico completo
                </Text>
                <MaterialIcons name="chevron-right" size={14} color="#6b7280" />
              </TouchableOpacity>
            </Card>
          </View>

          {/* ── Transaction History ─────────────────────────────────── */}
          <SectionHeader
            title="Histórico de Recargas"
            actionLabel="Ver todos"
            actionColor="#E8252A"
          />
          <View className="px-4 pb-2">
            <Card className="overflow-hidden">
              <HistoryItem
                icon="add-card"
                title="Recarga Prepaid"
                subtitle="Via multicaixa express"
                amount="+AOA 5.000"
                amountColor="#4ade80"
                date="Hoje, 10:45"
              />
              <HistoryItem
                icon="bolt"
                title="Consumo Diário"
                subtitle="Período: 01 - 18 Jul"
                amount="-AOA 1.850"
                amountColor="#E8252A"
                date="18 Jul"
              />
              <HistoryItem
                icon="add-card"
                title="Recarga Prepaid"
                subtitle="Via internet banking"
                amount="+AOA 10.000"
                amountColor="#4ade80"
                date="10 Jul"
              />
              <HistoryItem
                icon="receipt"
                title="Fatura Junho"
                subtitle="Referência: #2024-06-891"
                amount="-AOA 14.200"
                amountColor="#E8252A"
                date="01 Jul"
              />
            </Card>
          </View>

          {/* ── Device Status ───────────────────────────────────────── */}
          <SectionHeader
            title="Estado do Medidor"
            subtitle="Nº 4521-8831-007"
          />
          <View className="px-4 pb-4">
            <Card className="p-4 gap-3">
              <View className="flex-row gap-3">
                {[
                  {
                    label: "Tensão",
                    value: "220V",
                    icon: "electrical-services" as const,
                    status: "ok",
                  },
                  {
                    label: "Corrente",
                    value: "5.6A",
                    icon: "waves" as const,
                    status: "ok",
                  },
                  {
                    label: "Frequência",
                    value: "50Hz",
                    icon: "graphic-eq" as const,
                    status: "ok",
                  },
                ].map((stat) => (
                  <View
                    key={stat.label}
                    className="flex-1 bg-white/[0.03] border border-white/[0.05] rounded-lg p-3 items-center gap-1.5"
                  >
                    <MaterialIcons name={stat.icon} size={16} color="#E8252A" />
                    <Text className="text-white text-sm font-bold">
                      {stat.value}
                    </Text>
                    <Text className="text-gray-600 text-[9px] uppercase font-bold tracking-wide">
                      {stat.label}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Connection status */}
              <View className="flex-row items-center justify-between pt-1 border-t border-white/[0.05]">
                <View className="flex-row items-center gap-2">
                  <View
                    className="w-2 h-2 rounded-full bg-green-400"
                    style={{
                      shadowColor: "#4ade80",
                      shadowOpacity: 0.8,
                      shadowRadius: 4,
                    }}
                  />
                  <Text className="text-gray-400 text-xs">
                    Medidor Online • Ligação activa
                  </Text>
                </View>
                <Text className="text-gray-600 text-[10px]">Há 2 min</Text>
              </View>
            </Card>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}
