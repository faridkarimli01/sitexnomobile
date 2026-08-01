import React from 'react';
import { StyleSheet, View, Text, ScrollView, StatusBar, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/context/AppContext';
import { colors } from './src/theme';
import Header from './src/components/Header';

import HomeScreen from './src/screens/HomeScreen';
import CourseScreen from './src/screens/CourseScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ModulesScreen from './src/screens/ModulesScreen';
import LessonScreen from './src/screens/LessonScreen';
import AdminScreen from './src/screens/AdminScreen';

function Router() {
  const { route, authChecking } = useApp();

  if (authChecking) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator color={colors.teal} size="large" />
      </View>
    );
  }

  switch (route) {
    case 'course': return <CourseScreen />;
    case 'register': return <RegisterScreen />;
    case 'login': return <LoginScreen />;
    case 'dashboard': return <DashboardScreen />;
    case 'modules': return <ModulesScreen />;
    case 'lesson': return <LessonScreen />;
    case 'admin': return <AdminScreen />;
    case 'home':
    default:
      return <HomeScreen />;
  }
}

function Shell() {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <Header />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Router />
        <View style={styles.footer}>
          <Text style={styles.footerText}>AI Edu Lab · Azərbaycanda süni intellekt təhsili · © 2026</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Shell />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 40, flexGrow: 1 },
  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 100 },
  footer: {
    borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.07)', paddingTop: 24, marginTop: 40,
    alignItems: 'center',
  },
  footerText: { color: colors.textFaint, fontSize: 12, textAlign: 'center' },
});
