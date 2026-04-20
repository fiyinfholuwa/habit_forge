// src/screens/main/HabitsScreen.jsx
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { HABIT_TYPES } from '../../constants/config';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function HabitsScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { habits, loadHabits, deleteHabit } = useHabits();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

  useEffect(() => { loadHabits(); }, []);

  const handleDelete = (habitId) => {
    Alert.alert('Delete Habit', 'Are you sure you want to delete this habit?', [
      { text: 'Cancel', style: 'cancel' }, 
      { text: 'Delete', style: 'destructive', onPress: () => deleteHabit(habitId) }
    ]);
  };

  const getHabitTypeIcon = (type) => {
    const icons = {
      timer: { icon: 'hourglass-half', color: '#FF9800' },
      counter: { icon: 'counter', color: '#2196F3' },
      duration: { icon: 'clock', color: '#9C27B0' },
      checklist: { icon: 'checklist', color: '#4CAF50' },
      value: { icon: 'chart-line', color: '#FF5722' },
      boolean: { icon: 'toggle-switch', color: '#795548' },
    };
    return icons[type] || { icon: 'star', color: colors.primary };
  };

  const habitTypes = [
    { type: HABIT_TYPES.TIMER, name: 'Timer', icon: 'hourglass-half', iconSet: 'FontAwesome5', description: 'Time-based activities', color: '#FF9800' },
    { type: HABIT_TYPES.COUNTER, name: 'Counter', icon: 'counter', iconSet: 'MaterialCommunityIcons', description: 'Repetition-based habits', color: '#2196F3' },
    { type: HABIT_TYPES.DURATION, name: 'Duration', icon: 'clock', iconSet: 'FontAwesome5', description: 'Time window habits', color: '#9C27B0' },
    { type: HABIT_TYPES.CHECKLIST, name: 'Checklist', icon: 'checklist', iconSet: 'MaterialCommunityIcons', description: 'Multiple sub-tasks', color: '#4CAF50' },
    { type: HABIT_TYPES.VALUE, name: 'Value', icon: 'chart-line', iconSet: 'FontAwesome5', description: 'Measurable metrics', color: '#FF5722' },
    { type: HABIT_TYPES.BOOLEAN, name: 'Boolean', icon: 'toggle-switch', iconSet: 'MaterialCommunityIcons', description: 'Simple yes/no', color: '#795548' },
  ];

  const renderHabitItem = ({ item }) => {
    const typeIcon = getHabitTypeIcon(item.habit_type);
    
    return (
      <TouchableOpacity 
        style={[styles.habitCard, { backgroundColor: colors.card, borderColor: colors.border }]} 
        onPress={() => navigation.navigate('HabitDetail', { habit: item })}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={[colors.card, colors.card]}
          style={styles.habitGradient}
        >
          <View style={styles.habitContent}>
            <View style={[styles.habitIcon, { backgroundColor: typeIcon.color + '20' }]}>
              {item.habit_type === 'timer' && <FontAwesome5 name="hourglass-half" size={24} color={typeIcon.color} />}
              {item.habit_type === 'counter' && <MaterialCommunityIcons name="counter" size={24} color={typeIcon.color} />}
              {item.habit_type === 'duration' && <FontAwesome5 name="clock" size={24} color={typeIcon.color} />}
              {item.habit_type === 'checklist' && <MaterialCommunityIcons name="checklist" size={24} color={typeIcon.color} />}
              {item.habit_type === 'value' && <FontAwesome5 name="chart-line" size={24} color={typeIcon.color} />}
              {item.habit_type === 'boolean' && <MaterialCommunityIcons name="toggle-switch" size={24} color={typeIcon.color} />}
            </View>
            
            <View style={styles.habitInfo}>
              <View style={styles.habitHeader}>
                <Text style={[styles.habitTitle, { color: colors.text }]}>{item.title}</Text>
                <View style={[styles.typeBadge, { backgroundColor: typeIcon.color + '20' }]}>
                  <Text style={[styles.typeText, { color: typeIcon.color }]}>
                    {item.habit_type?.toUpperCase()}
                  </Text>
                </View>
              </View>
              
              <Text style={[styles.habitDescription, { color: colors.textSecondary }]} numberOfLines={2}>
                {item.description}
              </Text>
              
              <View style={styles.habitMeta}>
                <View style={styles.metaItem}>
                  <MaterialCommunityIcons name="fire" size={14} color="#FF6B6B" />
                  <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.streak || 0} days</Text>
                </View>
                <View style={styles.metaItem}>
                  <MaterialCommunityIcons name="target" size={14} color={colors.primary} />
                  <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                    {item.target_value}{item.target_unit ? ` ${item.target_unit}` : ''}
                  </Text>
                </View>
                <View style={styles.metaItem}>
                  <MaterialCommunityIcons name="star-four-points" size={14} color="#FFD700" />
                  <Text style={[styles.metaText, { color: colors.textSecondary }]}>+{item.target_value || 10} XP</Text>
                </View>
              </View>
            </View>
            
            <TouchableOpacity 
              style={[styles.deleteButton, { backgroundColor: colors.error + '10' }]} 
              onPress={() => handleDelete(item.id)}
            >
              <MaterialCommunityIcons name="trash-can-outline" size={20} color={colors.error} />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const renderIcon = (item) => {
    if (item.iconSet === 'FontAwesome5') {
      return <FontAwesome5 name={item.icon} size={32} color={item.color} />;
    }
    return <MaterialCommunityIcons name={item.icon} size={32} color={item.color} />;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="format-list-checkbox" size={28} color={colors.primary} />
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Habits</Text>
        </View>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]} 
          onPress={() => setModalVisible(true)}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
          <Text style={styles.addButtonText}>New</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList 
        data={habits} 
        renderItem={renderHabitItem} 
        keyExtractor={(item) => item.id.toString()} 
        contentContainerStyle={styles.listContent} 
        showsVerticalScrollIndicator={false} 
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="emoticon-happy-outline" size={80} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No habits yet</Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>Create your first habit to start tracking!</Text>
            <TouchableOpacity 
              style={[styles.emptyButton, { backgroundColor: colors.primary }]} 
              onPress={() => setModalVisible(true)}
            >
              <MaterialCommunityIcons name="plus-circle" size={20} color="#FFFFFF" />
              <Text style={styles.emptyButtonText}>Create Habit</Text>
            </TouchableOpacity>
          </View>
        )} 
      />
      
      <Modal 
        animationType="slide" 
        transparent 
        visible={modalVisible} 
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Choose Quest Type</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.modalSubtitle, { color: colors.textSecondary }]}>
              Select the type of habit you want to track
            </Text>
            
            <FlatList 
              data={habitTypes} 
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={[styles.typeOption, { borderColor: colors.border }]} 
                  onPress={() => { 
                    setSelectedType(item.type); 
                    navigation.navigate('CreateHabit', { habitType: item.type }); 
                    setModalVisible(false); 
                  }}
                  activeOpacity={0.7}
                >
                  <View style={[styles.typeIconContainer, { backgroundColor: item.color + '20' }]}>
                    {renderIcon(item)}
                  </View>
                  <View style={styles.typeInfo}>
                    <Text style={[styles.typeName, { color: colors.text }]}>{item.name}</Text>
                    <Text style={[styles.typeDesc, { color: colors.textSecondary }]}>{item.description}</Text>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textSecondary} />
                </TouchableOpacity>
              )} 
              keyExtractor={(item) => item.type} 
            />
          </View>
        </View>
      </Modal>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  addButton: { 
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 12,
  },
  addButtonText: { color: '#FFFFFF', fontWeight: '600' },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  habitCard: { 
    marginBottom: 12, 
    borderRadius: 16, 
    borderWidth: 1,
    overflow: 'hidden',
  },
  habitGradient: {
    padding: 16,
  },
  habitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  habitIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitInfo: { flex: 1 },
  habitHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8, 
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  habitTitle: { fontSize: 16, fontWeight: '600' },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  typeText: { fontSize: 10, fontWeight: '600' },
  habitDescription: { fontSize: 13, marginBottom: 8 },
  habitMeta: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: { fontSize: 11 },
  deleteButton: { 
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: { 
    alignItems: 'center', 
    paddingTop: 60,
    gap: 12,
  },
  emptyText: { fontSize: 18, fontWeight: '600' },
  emptySubtext: { fontSize: 14, textAlign: 'center', paddingHorizontal: 40 },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContent: { 
    width: '90%', 
    maxHeight: '80%', 
    padding: 20, 
    borderRadius: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: { fontSize: 24, fontWeight: '700' },
  modalSubtitle: { fontSize: 14, marginBottom: 20 },
  typeOption: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    borderWidth: 1, 
    borderRadius: 16, 
    marginBottom: 12 
  },
  typeIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  typeInfo: { flex: 1 },
  typeName: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  typeDesc: { fontSize: 12 },
});