import { AntDesign, Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { ROUTES, STRINGS, authService, contentService, notifyActiveGoalChanged } from "@linguaflow/shared-core";
import type { Strings } from "@linguaflow/shared-core";
import { styles } from "./AuthScreen.styles";

type Mode = "login" | "register";
const LOGO = require("../../../assets/lang-plus.svg");

export function AuthScreen() {
  const [mode, setMode] = useState<Mode>("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const passwordRules = getPasswordRules(password, STRINGS);
  const isPasswordValid = passwordRules.every((rule) => rule.valid);
  const passwordsMatch = password === confirmPassword;

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
  }

  async function submit() {
    if (mode === "register") {
      if (!username.trim()) return setError(STRINGS.auth.usernameRequiredRegister);
      if (!email.trim()) return setError(STRINGS.auth.emailRequired);
      if (!isPasswordValid) return setError(STRINGS.auth.passwordRulesIncomplete);
      if (!passwordsMatch) return setError(STRINGS.auth.passwordsDoNotMatch);
    } else {
      if (!username.trim()) return setError(STRINGS.auth.usernameRequiredLogin);
      if (!password) return setError(STRINGS.auth.passwordRequired);
    }

    setLoading(true);
    setError("");
    try {
      if (mode === "login") await authService.login(username, password);
      else await authService.register(username, email, password);

      try {
        const currentGoal = await contentService.getCurrentGoal();
        notifyActiveGoalChanged(currentGoal);
        router.replace("/(tabs)/home");
      } catch {
        notifyActiveGoalChanged(null);
        router.replace(ROUTES.onboarding as never);
      }
    } catch (err) {
      setError(getAuthErrorMessage(err, mode, STRINGS));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.glow} />
      <View style={styles.shell}>
        <View style={styles.header}>
          {logoFailed ? (
            <Text style={styles.logoFallback}>{STRINGS.app.name}</Text>
          ) : (
            <Image
              source={LOGO}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel={STRINGS.app.name}
              onError={() => setLogoFailed(true)}
            />
          )}
          <Text style={styles.subtitle}>{STRINGS.app.subtitle}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.tabs}>
            <Pressable style={[styles.tab, mode === "login" ? styles.activeTab : null]} onPress={() => switchMode("login")}>
              <Text style={mode === "login" ? styles.activeTabText : styles.tabText}>{STRINGS.auth.loginTab}</Text>
            </Pressable>
            <Pressable style={[styles.tab, mode === "register" ? styles.activeTab : null]} onPress={() => switchMode("register")}>
              <Text style={mode === "register" ? styles.activeTabText : styles.tabText}>{STRINGS.auth.registerTab}</Text>
            </Pressable>
          </View>

          <View style={styles.fields}>
            <Field label={STRINGS.auth.usernameLabel}>
              <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder={STRINGS.auth.usernameLabel} autoCapitalize="none" autoCorrect={false} />
            </Field>
            {mode === "register" ? (
              <Field label={STRINGS.auth.emailLabel}>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder={STRINGS.auth.emailLabel} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" />
              </Field>
            ) : null}
            <Field label={STRINGS.auth.passwordLabel}>
              <PasswordInput value={password} onChange={setPassword} placeholder={STRINGS.auth.passwordLabel} show={showPassword} onToggleShow={() => setShowPassword((value) => !value)} />
            </Field>
            {mode === "register" ? (
              <Field label={STRINGS.auth.confirmPasswordLabel}>
                <PasswordInput
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder={STRINGS.auth.confirmPasswordLabel}
                  show={showConfirm}
                  onToggleShow={() => setShowConfirm((value) => !value)}
                  hasError={confirmPassword.length > 0 && !passwordsMatch}
                />
              </Field>
            ) : null}
          </View>

          {mode === "login" ? <Text style={styles.forgot}>{STRINGS.auth.forgotPassword}</Text> : null}

          {mode === "register" && password.length > 0 ? (
            <View style={styles.rules}>
              {passwordRules.map((rule) => (
                <View key={rule.label} style={styles.rule}>
                  <AntDesign name="check-circle" size={14} color={rule.valid ? "#16a34a" : "#94a3b8"} />
                  <Text style={rule.valid ? styles.validRuleText : styles.ruleText}>{rule.label}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable style={[styles.submit, loading ? styles.disabled : null]} onPress={submit} disabled={loading}>
            <Text style={styles.submitText}>{loading ? STRINGS.app.loading : mode === "login" ? STRINGS.auth.loginTab : STRINGS.auth.registerTab}</Text>
            {!loading ? <AntDesign name="arrow-right" size={16} color="#ffffff" /> : null}
          </Pressable>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>{STRINGS.auth.orContinueWith}</Text>
            <View style={styles.dividerLine} />
          </View>

          <Pressable style={styles.google}>
            <AntDesign name="google" size={18} color="#4285f4" />
            <Text style={styles.googleText}>{STRINGS.auth.continueWithGoogle}</Text>
          </Pressable>

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>{mode === "login" ? STRINGS.auth.noAccountPrompt : STRINGS.auth.hasAccountPrompt}</Text>
            <Pressable onPress={() => switchMode(mode === "login" ? "register" : "login")}>
              <Text style={styles.switchAction}>{mode === "login" ? STRINGS.auth.registerTab : STRINGS.auth.loginTab}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  show,
  onToggleShow,
  hasError,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  show: boolean;
  onToggleShow: () => void;
  hasError?: boolean;
}) {
  return (
    <View style={[styles.passwordField, hasError ? styles.inputError : null]}>
      <TextInput
        style={styles.passwordInput}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        secureTextEntry={!show}
      />
      <Pressable style={styles.eyeButton} onPress={onToggleShow}>
        <Feather name={show ? "eye-off" : "eye"} size={18} color="#94a3b8" />
      </Pressable>
    </View>
  );
}

function getPasswordRules(password: string, strings: Strings) {
  return [
    { label: strings.auth.passwordRuleLength, valid: password.length >= 6 },
    { label: strings.auth.passwordRuleUppercase, valid: /[A-Z]/.test(password) },
    { label: strings.auth.passwordRuleLowercase, valid: /[a-z]/.test(password) },
    { label: strings.auth.passwordRuleNumber, valid: /\d/.test(password) },
  ];
}

function getAuthErrorMessage(error: unknown, mode: Mode, strings: Strings) {
  const message = error instanceof Error ? error.message : "";
  if (message.includes("Failed to fetch") || message.includes("Network request failed")) return strings.auth.errorBackendUnavailable;
  return mode === "login" ? strings.auth.errorLoginFallback : strings.auth.errorRegisterFallback;
}
