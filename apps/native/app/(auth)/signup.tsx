import { PasswordSchema } from "@cumi/shared";
import { Ionicons } from "@expo/vector-icons";
import { useForm } from "@tanstack/react-form";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import z from "zod";
import { InputPassword } from "@/components/input-password";
import { authClient } from "@/lib/auth-client";
import { queryClient } from "@/utils/trpc";

const SignupSchema = z
  .object({
    name: z.string(),
    email: z.email(),
    password: PasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function SignUpScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setAPIError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: { onSubmit: SignupSchema },
    onSubmit: async ({ value: { name, email, password } }) => {
      await authClient.signUp.email(
        { name, email, password },
        {
          onError: (error) => {
            setAPIError(error.error?.message || "Failed to sign in");
            setIsLoading(false);
          },
          onSuccess: () => {
            queryClient.refetchQueries();
            router.replace("/(drawer)");
          },
          onFinished: () => {
            setIsLoading(false);
          },
        }
      );
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow"
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6 py-12">
          {/* Header */}
          <View className="mb-8 items-center">
            <View className="mb-4 h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <Ionicons color="#3b82f6" name="cart" size={40} />
            </View>
            <Text className="mb-2 text-center font-bold text-3xl text-foreground">
              Welcome
            </Text>
            <Text className="text-center text-muted-foreground">
              Sign up to continue to Shopping List
            </Text>
          </View>

          {/* Error Message */}
          {apiError && (
            <View className="mb-6 rounded-lg bg-destructive/10 p-4">
              <View className="flex-row items-center gap-2">
                <Ionicons color="#ef4444" name="alert-circle" size={20} />
                <Text className="flex-1 text-destructive text-sm">
                  {apiError}
                </Text>
              </View>
            </View>
          )}

          {/* Email Input */}
          <form.Field name="email">
            {(field) => (
              <View className="mb-4">
                <Text className="mb-2 font-medium text-foreground text-sm">
                  Email
                </Text>
                <View className="flex-row items-center rounded-xl border border-input bg-card px-4">
                  <Ionicons
                    color="#9CA3AF"
                    name="mail-outline"
                    size={20}
                    style={{ marginRight: 12 }}
                  />
                  <TextInput
                    autoCapitalize="none"
                    autoComplete="email"
                    className="flex-1 py-4 text-foreground"
                    keyboardType="email-address"
                    onChangeText={field.handleChange}
                    placeholder="you@example.com"
                    placeholderTextColor="#9CA3AF"
                    value={field.state.value}
                  />
                </View>
              </View>
            )}
          </form.Field>

          {/* Password Input */}
          <form.Field name="password">
            {(field) => (
              <View className="mb-2">
                <Text className="mb-2 font-medium text-foreground text-sm">
                  Password
                </Text>
                <InputPassword
                  onChangeText={field.handleChange}
                  value={field.state.value}
                />
              </View>
            )}
          </form.Field>

          {/* Confirm Password Input */}
          <form.Field name="confirmPassword">
            {(field) => (
              <View className="mb-2">
                <Text className="mb-2 font-medium text-foreground text-sm">
                  Password
                </Text>
                <InputPassword
                  onChangeText={field.handleChange}
                  value={field.state.value}
                />
              </View>
            )}
          </form.Field>

          {/* Sign Up Button */}
          <TouchableOpacity
            className="flex-row items-center justify-center rounded-xl bg-primary p-4 active:bg-primary/90"
            disabled={isLoading}
            onPress={form.handleSubmit}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text className="font-semibold text-base text-primary-foreground">
                Sign Up
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
