import React, { useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuoteStore } from './hooks/useQuote';

const { width } = Dimensions.get('window');

const GRADIENT_COLORS: [string, string, string][] = [
  ['#667eea', '#764ba2', '#f093fb'],
  ['#11998e', '#38ef7d', '#a8e6cf'],
  ['#fc466b', '#3f5efb', '#a8c0ff'],
  ['#f12711', '#f5af19', '#ffc371'],
  ['#8e2de2', '#4a00e0', '#c471ed'],
  ['#00c6ff', '#0072ff', '#72c6ef'],
  ['#f857a6', '#ff5858', '#ffb199'],
  ['#1a2980', '#26d0ce', '#6dd5ed'],
];

export default function App() {
  const { currentQuote, getNewQuote } = useQuoteStore();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const gradientIndex = useRef(0);
  const [colors, setColors] = React.useState(GRADIENT_COLORS[0]);

  const handleTap = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    // Change gradient
    gradientIndex.current = (gradientIndex.current + 1) % GRADIENT_COLORS.length;
    setColors(GRADIENT_COLORS[gradientIndex.current]);

    // Animate out
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      getNewQuote();

      // Animate in
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, [fadeAnim, scaleAnim, getNewQuote]);

  return (
    <Pressable style={styles.container} onPress={handleTap}>
      <StatusBar style="light" />
      <LinearGradient
        colors={colors}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <Animated.View
            style={[
              styles.quoteContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <Text style={styles.quoteIcon}>"</Text>
            <Text style={styles.quoteText}>{currentQuote.text}</Text>
            <Text style={styles.authorText}>— {currentQuote.author}</Text>
          </Animated.View>

          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>Tap anywhere for a new quote</Text>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  quoteContainer: {
    alignItems: 'center',
    maxWidth: width * 0.9,
  },
  quoteIcon: {
    fontSize: 80,
    color: 'rgba(255, 255, 255, 0.3)',
    fontFamily: 'serif',
    marginBottom: -30,
    alignSelf: 'flex-start',
  },
  quoteText: {
    fontSize: 28,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 42,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  authorText: {
    fontSize: 18,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 30,
    fontStyle: 'italic',
  },
  hintContainer: {
    position: 'absolute',
    bottom: 60,
  },
  hintText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
    letterSpacing: 1,
  },
});
