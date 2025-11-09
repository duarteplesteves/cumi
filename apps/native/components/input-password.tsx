import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

type InputPasswordProps = React.ComponentProps<typeof TextInput>;

export function InputPassword({ className, ...props }: InputPasswordProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="flex-row items-center rounded-xl border border-input bg-card px-4">
      <Ionicons
        color="#9CA3AF"
        name="lock-closed-outline"
        size={20}
        style={{ marginRight: 12 }}
      />
      <TextInput
        autoCapitalize="none"
        autoComplete="password"
        className={`flex-1 py-4 text-foreground ${className}`}
        placeholder="Enter your password"
        placeholderTextColor="#9CA3AF"
        secureTextEntry={!showPassword}
        {...props}
      />
      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
        <Ionicons
          color="#9CA3AF"
          name={showPassword ? "eye-off-outline" : "eye-outline"}
          size={20}
        />
      </TouchableOpacity>
    </View>
  );
}
