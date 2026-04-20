// src/screens/habits/CreateHabitScreen.jsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { FREQUENCY_TYPES } from '../../constants/config';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function CreateHabitScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { habitType } = route.params;
  const { colors } = useTheme();
  const { createHabit } = useHabits();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    habit_type: habitType,
    frequency: FREQUENCY_TYPES.DAILY,
    target_value: habitType === 'timer' ? 10 : habitType === 'counter' ? 50 : habitType === 'value' ? 64 : 1,
    target_unit: habitType === 'timer' ? 'minutes' : habitType === 'counter' ? 'reps' : habitType === 'value' ? 'units' : '',
    difficulty: 'medium',
  });

  const getTypeIcon = () => {
    const icons = {
      timer: { icon: 'hourglass-half', color: '#FF9800', name: 'Timer' },
      counter: { icon: 'counter', color: '#2196F3', name: 'Counter' },
      duration: { icon: 'clock', color: '#9C27B0', name: 'Duration' },
      checklist: { icon: 'checklist', color: '#4CAF50', name: 'Checklist' },
      value: { icon: 'chart-line', color: '#FF5722', name: 'Value' },
      boolean: { icon: 'toggle-switch', color: '#795548', name: 'Boolean' },
    };
    return icons[habitType] || { icon: 'star', color: colors.primary, name: 'Habit' };
  };

  const typeInfo = getTypeIcon();

  const handleSubmit = async () => {
    if (!formData.title.trim()) return Alert.alert('Error', 'Please enter a habit title');
    const result = await createHabit(formData);
    if (result.success) { 
      Alert.alert('Success', 'Habit created successfully!'); 
      navigation.goBack();
    }
    else Alert.alert('Error', result.error);
  };

  const renderTypeSpecificFields = () => {
    switch (habitType) {
      case 'timer':
        return (
          <View style={styles.fieldGroup}>
            <View style={styles.labelContainer}>
              <FontAwesome5 name="hourglass-half" size={16} color={typeInfo.color} />
              <Text style={[styles.label, { color: colors.text }]}>Target Duration (minutes)</Text>
            </View>
            <TextInput 
              style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
              value={String(formData.target_value)} 
              onChangeText={(text) => setFormData(prev => ({ ...prev, target_value: parseInt(text) || 0 }))} 
              keyboardType="numeric" 
              placeholder="e.g., 30"
              placeholderTextColor={colors.textSecondary}
            />
          </View>
        );
      case 'counter':
        return (
          <>
            <View style={styles.fieldGroup}>
              <View style={styles.labelContainer}>
                <MaterialCommunityIcons name="counter" size={16} color={typeInfo.color} />
                <Text style={[styles.label, { color: colors.text }]}>Target Count</Text>
              </View>
              <TextInput 
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
                value={String(formData.target_value)} 
                onChangeText={(text) => setFormData(prev => ({ ...prev, target_value: parseInt(text) || 0 }))} 
                keyboardType="numeric" 
                placeholder="e.g., 50"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            <View style={styles.fieldGroup}>
              <View style={styles.labelContainer}>
                <MaterialCommunityIcons name="format-list-bulleted" size={16} color={typeInfo.color} />
                <Text style={[styles.label, { color: colors.text }]}>Unit (e.g., reps, pages)</Text>
              </View>
              <TextInput 
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
                value={formData.target_unit} 
                onChangeText={(text) => setFormData(prev => ({ ...prev, target_unit: text }))} 
                placeholder="reps"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </>
        );
      case 'value':
        return (
          <>
            <View style={styles.fieldGroup}>
              <View style={styles.labelContainer}>
                <FontAwesome5 name="chart-line" size={16} color={typeInfo.color} />
                <Text style={[styles.label, { color: colors.text }]}>Target Value</Text>
              </View>
              <TextInput 
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
                value={String(formData.target_value)} 
                onChangeText={(text) => setFormData(prev => ({ ...prev, target_value: parseInt(text) || 0 }))} 
                keyboardType="numeric" 
                placeholder="e.g., 64"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            <View style={styles.fieldGroup}>
              <View style={styles.labelContainer}>
                <MaterialCommunityIcons name="scale" size={16} color={typeInfo.color} />
                <Text style={[styles.label, { color: colors.text }]}>Unit (e.g., oz, hours)</Text>
              </View>
              <TextInput 
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
                value={formData.target_unit} 
                onChangeText={(text) => setFormData(prev => ({ ...prev, target_unit: text }))} 
                placeholder="units"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </>
        );
      case 'boolean':
        return (
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="information" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              Boolean habits are simple yes/no tasks. Complete them to earn XP!
            </Text>
          </View>
        );
      case 'checklist':
        return (
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="format-list-checkbox" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              You'll be able to add checklist items after creating the habit.
            </Text>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Create New Quest</Text>
        <View style={{ width: 40 }} />
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.form}>
        {/* Type Banner */}
        <LinearGradient
          colors={[typeInfo.color + '20', typeInfo.color + '05']}
          style={styles.typeBanner}
        >
          <View style={[styles.typeBannerIcon, { backgroundColor: typeInfo.color + '20' }]}>
            {habitType === 'timer' && <FontAwesome5 name="hourglass-half" size={32} color={typeInfo.color} />}
            {habitType === 'counter' && <MaterialCommunityIcons name="counter" size={32} color={typeInfo.color} />}
            {habitType === 'duration' && <FontAwesome5 name="clock" size={32} color={typeInfo.color} />}
            {habitType === 'checklist' && <MaterialCommunityIcons name="checklist" size={32} color={typeInfo.color} />}
            {habitType === 'value' && <FontAwesome5 name="chart-line" size={32} color={typeInfo.color} />}
            {habitType === 'boolean' && <MaterialCommunityIcons name="toggle-switch" size={32} color={typeInfo.color} />}
          </View>
          <View>
            <Text style={[styles.typeBannerTitle, { color: typeInfo.color }]}>{typeInfo.name} Habit</Text>
            <Text style={[styles.typeBannerDesc, { color: colors.textSecondary }]}>
              {habitType === 'timer' && 'Track time-based activities'}
              {habitType === 'counter' && 'Track repetition-based habits'}
              {habitType === 'duration' && 'Track time window habits'}
              {habitType === 'checklist' && 'Track multiple sub-tasks'}
              {habitType === 'value' && 'Track measurable metrics'}
              {habitType === 'boolean' && 'Simple yes/no tracking'}
            </Text>
          </View>
        </LinearGradient>

        {/* Title Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.labelContainer}>
            <MaterialCommunityIcons name="format-title" size={16} color={colors.primary} />
            <Text style={[styles.label, { color: colors.text }]}>Quest Title *</Text>
          </View>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
            placeholder="e.g., Morning Meditation" 
            placeholderTextColor={colors.textSecondary} 
            value={formData.title} 
            onChangeText={(text) => setFormData(prev => ({ ...prev, title: text }))} 
          />
        </View>

        {/* Description Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.labelContainer}>
            <MaterialCommunityIcons name="text" size={16} color={colors.primary} />
            <Text style={[styles.label, { color: colors.text }]}>Description (optional)</Text>
          </View>
          <TextInput 
            style={[styles.textArea, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} 
            placeholder="Describe your quest" 
            placeholderTextColor={colors.textSecondary} 
            value={formData.description} 
            onChangeText={(text) => setFormData(prev => ({ ...prev, description: text }))} 
            multiline 
            numberOfLines={3}
          />
        </View>

        {/* Type-specific fields */}
        {renderTypeSpecificFields()}

        {/* Frequency Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.labelContainer}>
            <MaterialCommunityIcons name="calendar-repeat" size={16} color={colors.primary} />
            <Text style={[styles.label, { color: colors.text }]}>Frequency</Text>
          </View>
          <View style={styles.frequencyContainer}>
            {Object.values(FREQUENCY_TYPES).map((freq) => (
              <TouchableOpacity 
                key={freq} 
                style={[
                  styles.frequencyOption, 
                  formData.frequency === freq && { backgroundColor: colors.primary }
                ]} 
                onPress={() => setFormData(prev => ({ ...prev, frequency: freq }))}
              >
                <Text style={[
                  styles.frequencyText, 
                  formData.frequency === freq && { color: '#FFFFFF' }
                ]}>
                  {freq.replace('_', ' ').toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Difficulty Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.labelContainer}>
            <MaterialCommunityIcons name="signal" size={16} color={colors.primary} />
            <Text style={[styles.label, { color: colors.text }]}>Difficulty</Text>
          </View>
          <View style={styles.difficultyContainer}>
            {['easy', 'medium', 'hard'].map((diff) => (
              <TouchableOpacity 
                key={diff} 
                style={[
                  styles.difficultyOption, 
                  formData.difficulty === diff && { 
                    backgroundColor: diff === 'easy' ? '#4CAF50' : diff === 'medium' ? '#FF9800' : '#F44336' 
                  }
                ]} 
                onPress={() => setFormData(prev => ({ ...prev, difficulty: diff }))}
              >
                <Text style={[
                  styles.difficultyText, 
                  formData.difficulty === diff && { color: '#FFFFFF' }
                ]}>
                  {diff.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.submitButton, { backgroundColor: colors.primary }]} 
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="sword" size={20} color="#FFFFFF" />
          <Text style={styles.submitButtonText}>Create Quest</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 60, 
    paddingBottom: 20 
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '600' },
  form: { paddingHorizontal: 20, paddingBottom: 40 },
  typeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  typeBannerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeBannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  typeBannerDesc: {
    fontSize: 12,
  },
  fieldGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  label: { fontSize: 14, fontWeight: '600' },
  input: { 
    height: 52, 
    borderWidth: 1, 
    borderRadius: 12, 
    paddingHorizontal: 16, 
    fontSize: 16 
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  frequencyContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8 
  },
  frequencyOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 8, 
    backgroundColor: '#E0E0E0' 
  },
  frequencyText: { 
    fontSize: 12, 
    fontWeight: '500' 
  },
  difficultyContainer: { 
    flexDirection: 'row', 
    gap: 12 
  },
  difficultyOption: { 
    flex: 1, 
    paddingVertical: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    backgroundColor: '#E0E0E0' 
  },
  difficultyText: { 
    fontSize: 14, 
    fontWeight: '600' 
  },
  submitButton: { 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16, 
    borderRadius: 12, 
    marginTop: 24 
  },
  submitButtonText: { 
    color: '#FFFFFF', 
    fontSize: 18, 
    fontWeight: '600' 
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginBottom: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
  },
});