import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Platform,
  TextInput,
  FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ToolMapView from '../components/ToolMapView';
import { Colors } from '../constants/theme';

// ─── Data ──────────────────────────────────────────────────────────────────

const CATEGORIES = ['All', 'Power Tools', 'Garden', 'Kitchen', 'Cleaning', 'Ladders', 'Sport'];

const CATEGORY_EMOJIS: Record<string, string> = {
  'Power Tools': '🔧',
  'Garden': '🌿',
  'Kitchen': '🍚',
  'Cleaning': '💧',
  'Ladders': '🪜',
  'Sport': '🏸',
};

const TOOLS = [
  {
    id: 't1',
    name: 'Power Drill',
    brand: 'Bosch GSB 500',
    category: 'Power Tools',
    ownerName: 'Rahul K.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/508e1eac784cd2ff946c6961f1250c54fb0960df.jpg',
    distance: '0.8 km',
    distanceNum: 0.8,
    available: true,
    rating: 4.8,
    lends: 12,
    emoji: '🔧',
    color: '#e8f4ff',
    accentColor: '#006496',
    condition: 'Excellent',
    description: 'High-torque drill with 25 accessories. Great for wall mounting and DIY.',
    coordinates: { latitude: 12.9124, longitude: 77.6431 },
  },
  {
    id: 't2',
    name: 'Pressure Washer',
    brand: 'Karcher K2',
    category: 'Cleaning',
    ownerName: 'Ananya R.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/dd3f4905a046bdbdf2e67f0d5c6970a2042ea866.jpg',
    distance: '1.1 km',
    distanceNum: 1.1,
    available: true,
    rating: 4.9,
    lends: 8,
    emoji: '💧',
    color: '#ecfdf5',
    accentColor: '#006156',
    condition: 'Good',
    description: 'Compact pressure washer, perfect for cars, bikes, and balcony floors.',
    coordinates: { latitude: 12.9085, longitude: 77.6358 },
  },
  {
    id: 't3',
    name: 'Aluminium Ladder',
    brand: '6 ft A-Frame',
    category: 'Ladders',
    ownerName: 'Sundar P.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/b117e6a3283d05781cdb00ec910eb9c43edccf2a.jpg',
    distance: '1.2 km',
    distanceNum: 1.2,
    available: false,
    rating: 4.7,
    lends: 19,
    emoji: '🪜',
    color: '#fef9ec',
    accentColor: '#92400e',
    condition: 'Good',
    description: 'Sturdy 6-foot foldable ladder. Supports up to 120kg. Anti-slip rubber feet.',
    coordinates: { latitude: 12.9068, longitude: 77.6445 },
  },
  {
    id: 't4',
    name: 'Lawn Mower',
    brand: 'Black & Decker',
    category: 'Garden',
    ownerName: 'Krishna B.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/e461dea91dc30ecc998b8c51f9d1e2d6d8b72ba2.jpg',
    distance: '0.5 km',
    distanceNum: 0.5,
    available: true,
    rating: 4.6,
    lends: 7,
    emoji: '🌿',
    color: '#f0fdf4',
    accentColor: '#366000',
    condition: 'Excellent',
    description: 'Electric lawn mower with 30L grass bag. Lightweight and easy to maneuver.',
    coordinates: { latitude: 12.9148, longitude: 77.6409 },
  },
  {
    id: 't5',
    name: 'Paint Roller Set',
    brand: '9-piece Pro Kit',
    category: 'Power Tools',
    ownerName: 'Divya S.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/a5a155c18c79b188e905538f4a83210ff81e2593.jpg',
    distance: '0.3 km',
    distanceNum: 0.3,
    available: true,
    rating: 5.0,
    lends: 4,
    emoji: '🖌️',
    color: '#fdf4ff',
    accentColor: '#7c3aed',
    condition: 'Like New',
    description: 'Professional 9-piece roller kit with trays and extension poles included.',
    coordinates: { latitude: 12.9128, longitude: 77.6372 },
  },
  {
    id: 't6',
    name: 'Idli Steamer',
    brand: 'Butterfly 6L',
    category: 'Kitchen',
    ownerName: 'Meera K.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/d06be186ecd39782b938b9795f54c3372c152d1d.jpg',
    distance: '0.6 km',
    distanceNum: 0.6,
    available: true,
    rating: 4.9,
    lends: 23,
    emoji: '🍚',
    color: '#fff7ed',
    accentColor: '#c2410c',
    condition: 'Good',
    description: 'Large-capacity 6L steamer, perfect for events and housewarming parties.',
    coordinates: { latitude: 12.9097, longitude: 77.6421 },
  },
  {
    id: 't7',
    name: 'Badminton Set',
    brand: 'Yonex 2-racket',
    category: 'Sport',
    ownerName: 'Vedant M.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/b117e6a3283d05781cdb00ec910eb9c43edccf2a.jpg',
    distance: '2.0 km',
    distanceNum: 2.0,
    available: true,
    rating: 4.5,
    lends: 6,
    emoji: '🏸',
    color: '#f0f9ff',
    accentColor: '#0369a1',
    condition: 'Good',
    description: 'Pair of Yonex rackets with 6 shuttlecocks. Great for weekend matches.',
    coordinates: { latitude: 12.9056, longitude: 77.6312 },
  },
  {
    id: 't8',
    name: 'Garden Sprayer',
    brand: 'Manual 5L Pump',
    category: 'Garden',
    ownerName: 'Tanushri S.',
    ownerAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/e461dea91dc30ecc998b8c51f9d1e2d6d8b72ba2.jpg',
    distance: '1.5 km',
    distanceNum: 1.5,
    available: false,
    rating: 4.3,
    lends: 10,
    emoji: '🌱',
    color: '#f0fdf4',
    accentColor: '#166534',
    condition: 'Good',
    description: 'Manual 5L pump sprayer. Ideal for pesticide or fertilizer application.',
    coordinates: { latitude: 12.9074, longitude: 77.6497 },
  },
];

type ViewMode = 'list' | 'map';

export default function ToolShareScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [selectedMapTool, setSelectedMapTool] = useState<string | null>(null);

  const filteredTools = useMemo(() => {
    return TOOLS.filter((tool) => {
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAvailability = showAvailableOnly ? tool.available : true;
      return matchesCategory && matchesSearch && matchesAvailability;
    });
  }, [selectedCategory, searchQuery, showAvailableOnly]);

  const availableCount = TOOLS.filter((t) => t.available).length;

  function handleRequestBorrow(tool: (typeof TOOLS)[0]) {
    router.push({
      pathname: '/tool-request',
      params: {
        toolId: tool.id,
        toolName: tool.name,
        toolBrand: tool.brand,
        toolEmoji: tool.emoji,
        toolColor: tool.color,
        toolAccentColor: tool.accentColor,
        toolCondition: tool.condition,
        toolDescription: tool.description,
        ownerName: tool.ownerName,
        ownerAvatar: tool.ownerAvatar,
        ownerRating: String(tool.rating),
        ownerLends: String(tool.lends),
        distance: tool.distance,
      },
    });
  }

  const renderToolCard = ({ item: tool }: { item: (typeof TOOLS)[0] }) => (
    <Pressable
      style={({ pressed }) => [
        styles.toolCard,
        pressed && { opacity: 0.92, transform: [{ scale: 0.98 }] },
        !tool.available && styles.toolCardUnavailable,
      ]}
      onPress={() => tool.available && handleRequestBorrow(tool)}
    >
      {/* Tool Emoji Badge */}
      <View style={[styles.toolEmojiWrap, { backgroundColor: tool.color }]}>
        <Text style={styles.toolEmoji}>{tool.emoji}</Text>
        {!tool.available ? (
          <View style={styles.unavailablePill}>
            <Text style={styles.unavailablePillText}>Borrowed</Text>
          </View>
        ) : null}
      </View>

      {/* Tool Info */}
      <View style={styles.toolInfo}>
        <Text style={styles.toolName} numberOfLines={1}>{tool.name}</Text>
        <Text style={styles.toolBrand} numberOfLines={1}>{tool.brand}</Text>
      </View>

      {/* Owner Row */}
      <View style={styles.ownerRow}>
        <Image
          source={{ uri: tool.ownerAvatar }}
          style={styles.ownerAvatar}
          contentFit="cover"
          transition={150}
        />
        <View style={styles.ownerDetails}>
          <Text style={styles.ownerName} numberOfLines={1}>{tool.ownerName}</Text>
          <Text style={styles.toolDistance}>{tool.distance}</Text>
        </View>
      </View>

      {/* Rating + Borrow count */}
      <View style={styles.toolMeta}>
        <View style={styles.ratingRow}>
          <Text style={styles.starIcon}>★</Text>
          <Text style={styles.ratingText}>{tool.rating}</Text>
        </View>
        <View style={styles.lendsBadge}>
          <Text style={styles.lendsText}>{tool.lends}× lent</Text>
        </View>
      </View>

      {/* CTA */}
      {tool.available ? (
        <View style={[styles.borrowBtn, { backgroundColor: tool.accentColor }]}>
          <Text style={styles.borrowBtnText}>Request</Text>
        </View>
      ) : (
        <View style={styles.borrowBtnDisabled}>
          <Text style={styles.borrowBtnDisabledText}>Unavailable</Text>
        </View>
      )}
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()} hitSlop={8}>
          <Text style={styles.backArrow}>←</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Tool Share</Text>
          <View style={styles.headerAvailablePill}>
            <Text style={styles.headerAvailableText}>{availableCount} available</Text>
          </View>
        </View>

        {/* View Toggle */}
        <View style={styles.viewToggleGroup}>
          <Pressable
            style={[styles.viewToggleBtn, viewMode === 'list' && styles.viewToggleBtnActive]}
            onPress={() => setViewMode('list')}
            hitSlop={4}
          >
            <Ionicons
              name="list"
              size={18}
              color={viewMode === 'list' ? Colors.white : Colors.muted}
            />
          </Pressable>
          <Pressable
            style={[styles.viewToggleBtn, viewMode === 'map' && styles.viewToggleBtnActive]}
            onPress={() => { setViewMode('map'); setSelectedMapTool(null); }}
            hitSlop={4}
          >
            <Ionicons
              name="map"
              size={18}
              color={viewMode === 'map' ? Colors.white : Colors.muted}
            />
          </Pressable>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchWrap}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIconText}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search tools, brands, owners..."
            placeholderTextColor="#9ca3af"
            returnKeyType="search"
          />
          {searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <View style={styles.clearIcon}>
                <Text style={styles.clearIconText}>✕</Text>
              </View>
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Category Filter */}
      <View style={styles.categoryBarWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryBarContent}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              style={[
                styles.categoryChip,
                selectedCategory === cat && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              {CATEGORY_EMOJIS[cat] ? (
                <Text style={styles.categoryChipEmoji}>{CATEGORY_EMOJIS[cat]}</Text>
              ) : null}
              <Text style={[
                styles.categoryChipText,
                selectedCategory === cat && styles.categoryChipTextActive,
              ]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* ─── MAP VIEW ─────────────────────────────────────────────────────── */}
      {viewMode === 'map' ? (
        <ToolMapView
          filteredTools={filteredTools}
          selectedMapTool={selectedMapTool}
          setSelectedMapTool={setSelectedMapTool}
          onRequestBorrow={handleRequestBorrow}
        />
      ) : (
        /* ─── LIST VIEW ──────────────────────────────────────────────────── */
        <>
          {/* Eco Banner */}
          <View style={styles.ecoBannerWrap}>
            <LinearGradient
              colors={['#064e3b', '#366000']}
              style={styles.ecoBanner}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.ecoBannerEmoji}>🌿</Text>
              <Text style={styles.ecoBannerText}>
                {'Every borrowed tool = one less product manufactured'}
              </Text>
            </LinearGradient>
          </View>

          {/* Results Label */}
          <View style={styles.resultsLabelWrap}>
            <Text style={styles.resultsLabel}>
              {filteredTools.length} tool{filteredTools.length !== 1 ? 's' : ''} nearby
              {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
            </Text>
            <Pressable
              style={[styles.filterToggle, showAvailableOnly && styles.filterToggleActive]}
              onPress={() => setShowAvailableOnly((v) => !v)}
            >
              <Text style={[styles.filterToggleText, showAvailableOnly && styles.filterToggleTextActive]}>
                Available only
              </Text>
            </Pressable>
          </View>

          {/* Grid */}
          <FlatList
            data={filteredTools}
            keyExtractor={(item) => item.id}
            renderItem={renderToolCard}
            numColumns={2}
            columnWrapperStyle={styles.gridRow}
            contentContainerStyle={[styles.gridContent, { paddingBottom: insets.bottom + 32 }]}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>🔍</Text>
                <Text style={styles.emptyTitle}>No tools found</Text>
                <Text style={styles.emptySubtitle}>
                  Try a different category or search term
                </Text>
              </View>
            }
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },

  // ─── Header ──────────────────────────────────────────────────────────────
  header: {
    backgroundColor: 'rgba(246,250,247,0.97)',
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    zIndex: 100,
    ...Platform.select({
      ios: {
        shadowColor: Colors.dark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
      },
      android: { elevation: 4 },
    }),
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 20,
    color: Colors.dark,
    fontWeight: '600',
    marginTop: -1,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.dark,
    letterSpacing: -0.5,
  },
  headerAvailablePill: {
    backgroundColor: 'rgba(73,123,9,0.15)',
    borderRadius: 9999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  headerAvailableText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.greenDeep,
    letterSpacing: 0.3,
  },

  // ─── View Toggle ──────────────────────────────────────────────────────────
  viewToggleGroup: {
    flexDirection: 'row',
    backgroundColor: Colors.inputBg,
    borderRadius: 12,
    padding: 3,
    gap: 2,
  },
  viewToggleBtn: {
    width: 36,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewToggleBtnActive: {
    backgroundColor: Colors.primary,
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
    }),
  },

  // ─── Search ───────────────────────────────────────────────────────────────
  searchWrap: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 4,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Platform.select({
      ios: {
        shadowColor: Colors.dark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: { elevation: 2 },
    }),
  },
  searchIconText: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    color: Colors.dark,
    padding: 0,
    includeFontPadding: false,
  },
  clearIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearIconText: {
    fontSize: 10,
    color: Colors.muted,
    fontWeight: '700',
  },

  // ─── Category Bar ─────────────────────────────────────────────────────────
  categoryBarWrap: {
    minHeight: 52,
    paddingVertical: 8,
  },
  categoryBarContent: {
    paddingHorizontal: 20,
    gap: 8,
    alignItems: 'center',
    flexDirection: 'row',
  },
  categoryChip: {
    borderRadius: 9999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  categoryChipActive: {
    backgroundColor: Colors.greenAccent,
    borderColor: Colors.greenAccent,
  },
  categoryChipEmoji: {
    fontSize: 12,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.muted,
  },
  categoryChipTextActive: {
    color: Colors.white,
  },

  // ─── Eco Banner ───────────────────────────────────────────────────────────
  ecoBannerWrap: {
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  ecoBanner: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ecoBannerEmoji: {
    fontSize: 16,
  },
  ecoBannerText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.greenLight,
    lineHeight: 17,
  },

  // ─── Results Label ────────────────────────────────────────────────────────
  resultsLabelWrap: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultsLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 0.5,
  },
  filterToggle: {
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  filterToggleActive: {
    borderColor: Colors.greenAccent,
    backgroundColor: 'rgba(73,123,9,0.1)',
  },
  filterToggleText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.muted,
  },
  filterToggleTextActive: {
    color: Colors.greenDeep,
  },

  // ─── Grid ─────────────────────────────────────────────────────────────────
  gridContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  gridRow: {
    gap: 12,
    marginBottom: 12,
  },

  // ─── Tool Card ────────────────────────────────────────────────────────────
  toolCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Platform.select({
      ios: {
        shadowColor: Colors.dark,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.07,
        shadowRadius: 20,
      },
      android: { elevation: 4 },
    }),
  },
  toolCardUnavailable: {
    opacity: 0.72,
  },
  toolEmojiWrap: {
    height: 80,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  toolEmoji: {
    fontSize: 36,
  },
  unavailablePill: {
    position: 'absolute',
    bottom: 6,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: 9999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  unavailablePillText: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  toolInfo: {
    gap: 2,
  },
  toolName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.dark,
    lineHeight: 20,
    letterSpacing: -0.3,
  },
  toolBrand: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.muted,
    lineHeight: 15,
  },
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  ownerAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.avatarBg,
  },
  ownerDetails: {
    flex: 1,
    gap: 0,
  },
  ownerName: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.dark,
    lineHeight: 15,
  },
  toolDistance: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.muted,
    lineHeight: 14,
  },
  toolMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  starIcon: {
    fontSize: 11,
    color: '#f59e0b',
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.dark,
  },
  lendsBadge: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 9999,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  lendsText: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 0.3,
  },
  borrowBtn: {
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: 'center',
  },
  borrowBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: -0.2,
  },
  borrowBtnDisabled: {
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: 'center',
    backgroundColor: Colors.inputBg,
  },
  borrowBtnDisabledText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.muted,
  },

  // ─── Empty State ──────────────────────────────────────────────────────────
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.dark,
  },
  emptySubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.muted,
    textAlign: 'center',
    lineHeight: 20,
  },

});
