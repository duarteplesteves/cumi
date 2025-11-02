import { Ionicons } from "@expo/vector-icons";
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
import { authClient } from "@/lib/auth-client";
import { queryClient } from "@/utils/trpc";

export default function LoginScreen() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [showPassword, setShowPassword] = useState(false);

	const handleLogin = async () => {
		if (!email || !password) {
			setError("Please enter both email and password");
			return;
		}

		setIsLoading(true);
		setError(null);

		await authClient.signIn.email(
			{
				email,
				password,
			},
			{
				onError: (error) => {
					setError(error.error?.message || "Failed to sign in");
					setIsLoading(false);
				},
				onSuccess: () => {
					queryClient.refetchQueries();
					router.replace("/(drawer)");
				},
				onFinished: () => {
					setIsLoading(false);
				},
			},
		);
	};

	const handleGoogleSignIn = async () => {
		setIsLoading(true);
		setError(null);

		await authClient.signIn.social(
			{ provider: "google" },
			{
				onError: (error) => {
					console.log("ERROR");
					setError(error.error?.message || "Failed to sign in with Google");
					setIsLoading(false);
				},
				onSuccess: () => {
					queryClient.refetchQueries();
					router.replace("/(drawer)");
				},
				onFinished: () => {
					setIsLoading(false);
				},
			},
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
							<Ionicons name="cart" size={40} color="#3b82f6" />
						</View>
						<Text className="mb-2 text-center font-bold text-3xl text-foreground">
							Welcome Back
						</Text>
						<Text className="text-center text-muted-foreground">
							Sign in to continue to Shopping List
						</Text>
					</View>

					{/* Error Message */}
					{error && (
						<View className="mb-6 rounded-lg bg-destructive/10 p-4">
							<View className="flex-row items-center gap-2">
								<Ionicons name="alert-circle" size={20} color="#ef4444" />
								<Text className="flex-1 text-destructive text-sm">{error}</Text>
							</View>
						</View>
					)}

					{/* Social Login */}
					<TouchableOpacity
						onPress={handleGoogleSignIn}
						disabled={isLoading}
						className="mb-6 flex-row items-center justify-center gap-3 rounded-xl border border-border bg-card p-4 active:bg-accent"
					>
						<Ionicons name="logo-google" size={20} color="#4285F4" />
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
					<View className="mb-4">
						<Text className="mb-2 font-medium text-foreground text-sm">
							Email
						</Text>
						<View className="flex-row items-center rounded-xl border border-input bg-card px-4">
							<Ionicons
								name="mail-outline"
								size={20}
								color="#9CA3AF"
								style={{ marginRight: 12 }}
							/>
							<TextInput
								className="flex-1 py-4 text-foreground"
								placeholder="you@example.com"
								value={email}
								onChangeText={setEmail}
								placeholderTextColor="#9CA3AF"
								keyboardType="email-address"
								autoCapitalize="none"
								autoComplete="email"
							/>
						</View>
					</View>

					{/* Password Input */}
					<View className="mb-2">
						<Text className="mb-2 font-medium text-foreground text-sm">
							Password
						</Text>
						<View className="flex-row items-center rounded-xl border border-input bg-card px-4">
							<Ionicons
								name="lock-closed-outline"
								size={20}
								color="#9CA3AF"
								style={{ marginRight: 12 }}
							/>
							<TextInput
								className="flex-1 py-4 text-foreground"
								placeholder="Enter your password"
								value={password}
								onChangeText={setPassword}
								placeholderTextColor="#9CA3AF"
								secureTextEntry={!showPassword}
								autoCapitalize="none"
								autoComplete="password"
							/>
							<TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
								<Ionicons
									name={showPassword ? "eye-off-outline" : "eye-outline"}
									size={20}
									color="#9CA3AF"
								/>
							</TouchableOpacity>
						</View>
					</View>

					{/* Sign In Button */}
					<TouchableOpacity
						onPress={handleLogin}
						disabled={isLoading}
						className="flex-row items-center justify-center rounded-xl bg-primary p-4 active:bg-primary/90"
					>
						{isLoading ? (
							<ActivityIndicator size="small" color="#fff" />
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
