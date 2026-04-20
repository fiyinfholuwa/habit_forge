// src/screens/social/FriendsScreen.jsx
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function FriendsScreen() {
  const { colors } = useTheme();
  const { friends, loadFriends, sendFriendRequest } = useHabits();
  const [followPartners, setFollowPartners] = useState([]);
  const [invitedPartners, setInvitedPartners] = useState([]);
  const [activeTab, setActiveTab] = useState('partners');
  const [email, setEmail] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);

  useEffect(() => { 
    loadFriends();
    // Load follow partners from your storage/state
    loadFollowPartnersData();
  }, []);

  const loadFollowPartnersData = () => {
    // Mock data - replace with your actual data source
    const mockPartners = [
      { id: '1', name: 'Alex Johnson', email: 'alex@example.com', streak: 15, xp: 1250, avatar: 'A' },
      { id: '2', name: 'Sarah Wilson', email: 'sarah@example.com', streak: 8, xp: 890, avatar: 'S' },
    ];
    const mockInvited = [
      { id: '3', email: 'mike@example.com', status: 'pending', sentAt: '2024-01-15' },
      { id: '4', email: 'emma@example.com', status: 'pending', sentAt: '2024-01-14' },
    ];
    setFollowPartners(mockPartners);
    setInvitedPartners(mockInvited);
  };

  const handleSendInvite = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter an email address');
      return;
    }
    
    // Add to invited partners
    const newInvite = {
      id: Date.now().toString(),
      email: email,
      status: 'pending',
      sentAt: new Date().toISOString()
    };
    setInvitedPartners([...invitedPartners, newInvite]);
    setEmail('');
    setShowInviteModal(false);
    Alert.alert('Success', `Invitation sent to ${email}`);
  };

  const cancelInvite = (inviteId) => {
    Alert.alert(
      'Cancel Invitation',
      'Are you sure you want to cancel this invitation?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Yes', 
          style: 'destructive',
          onPress: () => {
            setInvitedPartners(invitedPartners.filter(invite => invite.id !== inviteId));
            Alert.alert('Cancelled', 'Invitation cancelled successfully');
          }
        }
      ]
    );
  };

  const PartnerCard = ({ partner }) => (
    <LinearGradient
      colors={[colors.card, colors.card]}
      style={[styles(colors).partnerCard, { borderColor: colors.border }]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles(colors).partnerAvatar}>
        <LinearGradient
          colors={[colors.primary, colors.primary + '80']}
          style={styles(colors).avatarGradient}
        >
          <Text style={styles(colors).avatarText}>
            {partner.name?.charAt(0)?.toUpperCase() || partner.avatar || 'U'}
          </Text>
        </LinearGradient>
      </View>
      
      <View style={styles(colors).partnerInfo}>
        <Text style={[styles(colors).partnerName, { color: colors.text }]}>
          {partner.name}
        </Text>
        <Text style={[styles(colors).partnerEmail, { color: colors.textSecondary }]}>
          {partner.email}
        </Text>
        <View style={styles(colors).partnerStats}>
          <View style={styles(colors).statBadge}>
            <MaterialCommunityIcons name="fire" size={12} color="#FF6B6B" />
            <Text style={[styles(colors).statText, { color: colors.textSecondary }]}>
              {partner.streak || 0} days
            </Text>
          </View>
          <View style={styles(colors).statBadge}>
            <MaterialCommunityIcons name="star-four-points" size={12} color="#FFD700" />
            <Text style={[styles(colors).statText, { color: colors.textSecondary }]}>
              {partner.xp || 0} XP
            </Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[styles(colors).messageButton, { borderColor: colors.primary }]} 
        activeOpacity={0.7}
      >
        <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
      </TouchableOpacity>
    </LinearGradient>
  );

  const InvitedCard = ({ invite }) => (
    <LinearGradient
      colors={[colors.card, colors.card]}
      style={[styles(colors).invitedCard, { borderColor: colors.border }]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles(colors).invitedAvatar}>
        <LinearGradient
          colors={['#FFD700', '#FFA500']}
          style={styles(colors).avatarGradient}
        >
          <MaterialCommunityIcons name="email-outline" size={24} color="#FFFFFF" />
        </LinearGradient>
      </View>
      
      <View style={styles(colors).invitedInfo}>
        <Text style={[styles(colors).invitedEmail, { color: colors.text }]}>
          {invite.email}
        </Text>
        <View style={styles(colors).invitedStatus}>
          <View style={[styles(colors).statusDot, { backgroundColor: '#FFA500' }]} />
          <Text style={[styles(colors).statusText, { color: colors.textSecondary }]}>
            {invite.status === 'pending' ? 'Pending' : invite.status}
          </Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[styles(colors).cancelButton, { backgroundColor: colors.error + '10' }]} 
        onPress={() => cancelInvite(invite.id)}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons name="close" size={20} color={colors.error} />
      </TouchableOpacity>
    </LinearGradient>
  );

  return (
    <View style={[styles(colors).container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles(colors).header}>
        <View style={styles(colors).headerLeft}>
          <MaterialCommunityIcons name="handshake" size={28} color={colors.primary} />
          <Text style={[styles(colors).headerTitle, { color: colors.text }]}>
            Follow Partners
          </Text>
        </View>
        <TouchableOpacity 
          style={[styles(colors).inviteButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowInviteModal(true)}
        >
          <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
          <Text style={styles(colors).inviteButtonText}>Invite</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles(colors).tabContainer}>
        <TouchableOpacity 
          style={[styles(colors).tab, activeTab === 'partners' && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]} 
          onPress={() => setActiveTab('partners')}
        >
          <Text style={[styles(colors).tabText, { color: activeTab === 'partners' ? colors.primary : colors.textSecondary }]}>
            Partners ({followPartners.length})
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles(colors).tab, activeTab === 'invited' && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]} 
          onPress={() => setActiveTab('invited')}
        >
          <Text style={[styles(colors).tabText, { color: activeTab === 'invited' ? colors.primary : colors.textSecondary }]}>
            Invited ({invitedPartners.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Partners List */}
      {activeTab === 'partners' && (
        <FlatList 
          data={followPartners} 
          renderItem={({ item }) => <PartnerCard partner={item} />} 
          keyExtractor={(item) => item.id} 
          contentContainerStyle={styles(colors).listContent} 
          showsVerticalScrollIndicator={false} 
          ListEmptyComponent={() => (
            <View style={styles(colors).emptyContainer}>
              <MaterialCommunityIcons name="handshake-outline" size={64} color={colors.textSecondary} />
              <Text style={[styles(colors).emptyText, { color: colors.textSecondary }]}>
                No partners yet
              </Text>
              <Text style={[styles(colors).emptySubtext, { color: colors.textSecondary }]}>
                Invite friends to become your follow partners
              </Text>
              <TouchableOpacity 
                style={[styles(colors).emptyButton, { backgroundColor: colors.primary }]}
                onPress={() => setShowInviteModal(true)}
              >
                <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
                <Text style={styles(colors).emptyButtonText}>Invite Partner</Text>
              </TouchableOpacity>
            </View>
          )} 
        />
      )}

      {/* Invited List */}
      {activeTab === 'invited' && (
        <FlatList 
          data={invitedPartners} 
          renderItem={({ item }) => <InvitedCard invite={item} />} 
          keyExtractor={(item) => item.id} 
          contentContainerStyle={styles(colors).listContent} 
          showsVerticalScrollIndicator={false} 
          ListEmptyComponent={() => (
            <View style={styles(colors).emptyContainer}>
              <MaterialCommunityIcons name="email-outline" size={64} color={colors.textSecondary} />
              <Text style={[styles(colors).emptyText, { color: colors.textSecondary }]}>
                No pending invites
              </Text>
              <Text style={[styles(colors).emptySubtext, { color: colors.textSecondary }]}>
                Send invitations to friends to become partners
              </Text>
            </View>
          )} 
        />
      )}

      {/* Invite Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={showInviteModal}
        onRequestClose={() => setShowInviteModal(false)}
      >
        <View style={styles(colors).modalOverlay}>
          <View style={[styles(colors).modalContent, { backgroundColor: colors.card }]}>
            <View style={styles(colors).modalHeader}>
              <Text style={[styles(colors).modalTitle, { color: colors.text }]}>
                Invite Partner
              </Text>
              <TouchableOpacity onPress={() => setShowInviteModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <Text style={[styles(colors).modalSubtitle, { color: colors.textSecondary }]}>
              Enter your friend's email address to invite them as a follow partner. They'll receive an invitation to connect with you.
            </Text>
            
            <View style={[styles(colors).inputWrapper, { borderColor: colors.border, backgroundColor: colors.background }]}>
              <MaterialCommunityIcons name="email" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles(colors).modalInput, { color: colors.text }]}
                placeholder="friend@example.com"
                placeholderTextColor={colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            
            <TouchableOpacity 
              style={[styles(colors).sendButton, { backgroundColor: colors.primary }]}
              onPress={handleSendInvite}
            >
              <MaterialCommunityIcons name="send" size={20} color="#FFFFFF" />
              <Text style={styles(colors).sendButtonText}>Send Invitation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = (colors) => StyleSheet.create({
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
  inviteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  inviteButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  tabContainer: { 
    flexDirection: 'row', 
    paddingHorizontal: 20, 
    marginBottom: 16,
    gap: 20,
  },
  tab: { 
    paddingVertical: 10,
    alignItems: 'center',
  },
  tabText: { 
    fontSize: 15, 
    fontWeight: '600' 
  },
  listContent: { 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  partnerCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    borderRadius: 16, 
    borderWidth: 1, 
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  invitedCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    borderRadius: 16, 
    borderWidth: 1, 
    marginBottom: 12,
  },
  partnerAvatar: {
    marginRight: 12,
  },
  invitedAvatar: {
    marginRight: 12,
  },
  avatarGradient: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  partnerInfo: {
    flex: 1,
    gap: 4,
  },
  invitedInfo: {
    flex: 1,
    gap: 4,
  },
  partnerName: {
    fontSize: 16,
    fontWeight: '600',
  },
  partnerEmail: {
    fontSize: 12,
  },
  invitedEmail: {
    fontSize: 15,
    fontWeight: '500',
  },
  partnerStats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
  },
  invitedStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
  },
  messageButton: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    borderWidth: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  cancelButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: { 
    alignItems: 'center', 
    paddingTop: 60,
    gap: 12,
  },
  emptyText: { 
    fontSize: 18, 
    fontWeight: '600' 
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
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
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    padding: 20,
    borderRadius: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  modalSubtitle: {
    fontSize: 13,
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  modalInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  sendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});