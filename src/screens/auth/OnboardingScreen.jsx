// src/screens/auth/OnboardingScreen.jsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');

const onboardingData = [
  { 
    id: '1', 
    title: 'Build Better Habits', 
    description: 'Track daily habits and build consistent routines that stick',
    icon: 'bullseye',
    iconSet: 'FontAwesome5',
    gradient: ['#FF6B6B', '#FF8E53']
  },
  { 
    id: '2', 
    title: 'Stay Motivated', 
    description: 'Watch your streaks grow and celebrate your progress',
    icon: 'flame',
    iconSet: 'Ionicons',
    gradient: ['#FFA07A', '#FF6B6B']
  },
  { 
    id: '3', 
    title: 'Earn Rewards', 
    description: 'Complete habits to earn points and unlock achievements',
    icon: 'gift',
    iconSet: 'FontAwesome5',
    gradient: ['#FFD93D', '#FFB347']
  },
  { 
    id: '4', 
    title: 'Challenge Friends', 
    description: 'Compete with friends and join exciting challenges',
    icon: 'users',
    iconSet: 'FontAwesome5',
    gradient: ['#6C5CE7', '#A8A4FF']
  },
];

const getIconComponent = (iconSet) => {
  switch(iconSet) {
    case 'Ionicons':
      return Ionicons;
    case 'MaterialCommunityIcons':
      return MaterialCommunityIcons;
    default:
      return FontAwesome5;
  }
};

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  
  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Icon bounce animation when slide changes
    Animated.parallel([
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(bounceAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Reset bounce animation
    bounceAnim.setValue(0);
  }, [currentIndex]);

  const animateTransition = () => {
    // Reset slide animation to start position
    slideAnim.setValue(0);
    
    // Trigger the slide animation
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      // Reset after animation completes
      slideAnim.setValue(0);
    });
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      animateTransition();
      flatListRef.current.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      navigation.replace('Login');
    }
  };

  const handleSkip = () => navigation.replace('Login');

  const handleDotPress = (index) => {
    if (index !== currentIndex) {
      animateTransition();
      
      // Scroll to selected index
      flatListRef.current.scrollToIndex({ 
        index: index, 
        animated: true 
      });
    }
  };

  const renderIcon = (item) => {
    const IconComponent = getIconComponent(item.iconSet);
    return <IconComponent name={item.icon} size={70} color="#FFFFFF" />;
  };

  const renderItem = ({ item }) => {
    const bounce = bounceAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, -20, 0],
    });

    const translateX = slideAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 30],
    });

    const opacity = slideAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.3, 1],
    });

    return (
      <View style={[styles.slide, { width }]}>
        <Animated.View style={[
          styles.iconContainer,
          {
            transform: [
              { scale: scaleAnim },
              { translateY: bounce }
            ],
            opacity: fadeAnim
          }
        ]}>
          <LinearGradient
            colors={item.gradient}
            style={styles.iconGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {renderIcon(item)}
          </LinearGradient>
        </Animated.View>
        
        <Animated.Text style={[
          styles.title, 
          { 
            color: colors.text,
            transform: [{ translateX: translateX }],
            opacity: opacity
          }
        ]}>
          {item.title}
        </Animated.Text>
        
        <Animated.Text style={[
          styles.description, 
          { 
            color: colors.textSecondary,
            transform: [{ translateX: translateX }],
            opacity: opacity
          }
        ]}>
          {item.description}
        </Animated.Text>
      </View>
    );
  };

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {onboardingData.map((_, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => handleDotPress(index)}
          activeOpacity={0.7}
          style={styles.dotTouchable}
        >
          <Animated.View
            style={[
              styles.dot,
              {
                backgroundColor: index === currentIndex ? '#FF6B6B' : colors.border,
                width: index === currentIndex ? 24 : 8,
              },
            ]}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={[styles.skipText, { color: colors.textSecondary }]}>Skip</Text>
      </TouchableOpacity>
      
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        keyExtractor={(item) => item.id}
      />
      
      {renderDots()}
      
      <TouchableOpacity
        style={[styles.nextButton]}
        onPress={handleNext}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={onboardingData[currentIndex].gradient}
          style={styles.nextButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={styles.nextButtonText}>
            {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          {currentIndex === onboardingData.length - 1 ? (
            <Ionicons name="checkmark" size={20} color="#FFFFFF" style={styles.buttonIcon} />
          ) : (
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={styles.buttonIcon} />
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  skipButton: { 
    position: 'absolute', 
    top: 60, 
    right: 20, 
    zIndex: 10, 
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 20,
  },
  skipText: { 
    fontSize: 16, 
    fontWeight: '500' 
  },
  slide: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 32 
  },
  iconContainer: {
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  iconGradient: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { 
    fontSize: 32, 
    fontWeight: '800', 
    textAlign: 'center', 
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  description: { 
    fontSize: 17, 
    textAlign: 'center', 
    lineHeight: 26, 
    paddingHorizontal: 20,
    opacity: 0.8,
  },
  dotsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 30,
    gap: 8,
  },
  dotTouchable: {
    paddingHorizontal: 4,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: { 
    height: 8, 
    borderRadius: 4, 
  },
  nextButton: {
    marginHorizontal: 24,
    marginBottom: 50,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonGradient: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  nextButtonText: { 
    color: '#FFFFFF', 
    fontSize: 18, 
    fontWeight: '600',
    marginRight: 8,
  },
  buttonIcon: {
    marginLeft: 4,
  },
});