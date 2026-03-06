import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";

export function Benefit({
  icon,
  label,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
}) {
  return (
    <View className="items-center gap-2">
      <Feather name={icon} size={24} color="#e8252a" />
      <Text className="text-xs font-bold text-foreground-muted tracking-wider">
        {label}
      </Text>
    </View>
  );
}
