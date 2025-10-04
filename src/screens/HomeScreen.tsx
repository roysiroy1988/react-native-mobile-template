import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { globalStyles } from '../styles/globalStyles';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants';

const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to TemplateIOSApp</Text>
          <Text style={styles.subtitle}>
            Hello, {user?.name || 'User'}!
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Getting Started</Text>
          <Text style={styles.sectionText}>
            This is your React Native iOS template app with a professional folder structure.
            It includes:
          </Text>
          
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>• Redux Toolkit for state management</Text>
            <Text style={styles.featureItem}>• React Navigation for routing</Text>
            <Text style={styles.featureItem}>• TypeScript for type safety</Text>
            <Text style={styles.featureItem}>• Custom hooks and utilities</Text>
            <Text style={styles.featureItem}>• Reusable UI components</Text>
            <Text style={styles.featureItem}>• API client setup</Text>
            <Text style={styles.featureItem}>• Global styles and theming</Text>
          </View>
        </View>

        <View style={styles.actionContainer}>
          <Button
            title="Sign Out"
            onPress={logout}
            variant="outline"
            style={styles.signOutButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  contentContainer: {
    padding: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xxxl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    color: COLORS.gray[600],
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.semibold,
    color: COLORS.black,
    marginBottom: SPACING.sm,
  },
  sectionText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gray[700],
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  featureList: {
    backgroundColor: COLORS.gray[50],
    padding: SPACING.md,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  featureItem: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gray[700],
    marginBottom: SPACING.xs,
    lineHeight: 20,
  },
  actionContainer: {
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  signOutButton: {
    minWidth: 120,
  },
});

export default HomeScreen;
