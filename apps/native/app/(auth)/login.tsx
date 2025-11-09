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

export const SignInSchema = z.object({
  email: z.email({ error: "Invalid email address" }),
  password: z.string(),
});

export default function SignInScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setAPIError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: SignInSchema,
    },
    onSubmit: async ({ value: { email, password } }) => {
      if (!(email && password)) {
        setAPIError("Please enter both email and password");
        return;
      }

      setIsLoading(true);
      setAPIError(null);

      await authClient.signIn.email(
        {
          email,
          password,
        },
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

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setAPIError(null);

    await authClient.signIn.social(
      { provider: "google" },
      {
        onError: (error) => {
          console.log("ERROR");
          setAPIError(error.error?.message || "Failed to sign in with Google");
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
  };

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
              Welcome Back
            </Text>
            <Text className="text-center text-muted-foreground">
              Sign in to continue to Shopping List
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

          {/* Social Login */}
          <TouchableOpacity
            className="mb-6 flex-row items-center justify-center gap-3 rounded-xl border border-border bg-card p-4 active:bg-accent"
            disabled={isLoading}
            onPress={handleGoogleSignIn}
          >
            <Ionicons color="#4285F4" name="logo-google" size={20} />
            <Text className="font-medium text-foreground">
              Continue with Google
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="mb-6 flex-row items-center">
            <View className="h-[1px] flex-1 bg-border" />
            <Text className="mx-4 text-muted-foreground text-sm">
              or continue with email
            </Text>
            <View className="h-[1px] flex-1 bg-border" />
          </View>

          {/* Email Input */}
          <form.Field name="password">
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

          {/* Sign In Button */}
          <TouchableOpacity
            className="flex-row items-center justify-center rounded-xl bg-primary p-4 active:bg-primary/90"
            disabled={isLoading}
            onPress={form.handleSubmit}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text className="font-semibold text-base text-primary-foreground">
                Sign In
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
