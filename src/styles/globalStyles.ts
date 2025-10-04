import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants';

const { width, height } = Dimensions.get('window');

export const globalStyles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  
  // Padding & Margin
  paddingXS: { padding: SPACING.xs },
  paddingSM: { padding: SPACING.sm },
  paddingMD: { padding: SPACING.md },
  paddingLG: { padding: SPACING.lg },
  paddingXL: { padding: SPACING.xl },
  
  marginXS: { margin: SPACING.xs },
  marginSM: { margin: SPACING.sm },
  marginMD: { margin: SPACING.md },
  marginLG: { margin: SPACING.lg },
  marginXL: { margin: SPACING.xl },
  
  // Typography
  textXS: {
    fontSize: TYPOGRAPHY.sizes.xs,
    color: COLORS.black,
  },
  textSM: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.black,
  },
  textMD: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.black,
  },
  textLG: {
    fontSize: TYPOGRAPHY.sizes.lg,
    color: COLORS.black,
  },
  textXL: {
    fontSize: TYPOGRAPHY.sizes.xl,
    color: COLORS.black,
  },
  
  textBold: {
    fontWeight: TYPOGRAPHY.weights.bold,
  },
  textSemiBold: {
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  textMedium: {
    fontWeight: TYPOGRAPHY.weights.medium,
  },
  
  textCenter: {
    textAlign: 'center',
  },
  textLeft: {
    textAlign: 'left',
  },
  textRight: {
    textAlign: 'right',
  },
  
  // Colors
  textPrimary: { color: COLORS.primary },
  textSecondary: { color: COLORS.secondary },
  textSuccess: { color: COLORS.success },
  textWarning: { color: COLORS.warning },
  textError: { color: COLORS.error },
  textGray: { color: COLORS.gray[500] },
  
  // Background Colors
  bgPrimary: { backgroundColor: COLORS.primary },
  bgSecondary: { backgroundColor: COLORS.secondary },
  bgSuccess: { backgroundColor: COLORS.success },
  bgWarning: { backgroundColor: COLORS.warning },
  bgError: { backgroundColor: COLORS.error },
  bgLight: { backgroundColor: COLORS.light },
  bgWhite: { backgroundColor: COLORS.white },
  bgGray: { backgroundColor: COLORS.gray[100] },
  
  // Borders
  border: {
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  borderRadius: {
    borderRadius: 8,
  },
  borderRadiusLG: {
    borderRadius: 16,
  },
  borderRadiusXL: {
    borderRadius: 24,
  },
  
  // Shadows
  shadow: {
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shadowLG: {
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 10,
  },
  
  // Layout
  fullWidth: {
    width: '100%',
  },
  fullHeight: {
    height: '100%',
  },
  screenWidth: {
    width: width,
  },
  screenHeight: {
    height: height,
  },
});

export const theme = {
  colors: COLORS,
  spacing: SPACING,
  typography: TYPOGRAPHY,
  dimensions: {
    window: { width, height },
  },
};
