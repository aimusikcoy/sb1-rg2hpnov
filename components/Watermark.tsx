import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

export function Watermark() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Prototype R&D • Not for commercial release • zenflowlabs.netlify.app
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.dark.surface2,
    alignItems: 'center',
  },
  text: {
    ...typography.caption,
    color: colors.dark.textTertiary,
    textAlign: 'center',
  },
});
