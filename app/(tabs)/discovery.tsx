import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius, FontSize } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function DiscoveryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarBorder}>
            <Image
              source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/80f1e3ed864f2f0aac80e203af6c6946c77d335b.jpg' }}
              style={styles.avatarImg}
              contentFit="cover"
            />
          </View>
          <Text style={styles.headerBrand}>Neighborly</Text>
        </View>
        <Pressable style={styles.notifBtn}>
          <Image
            source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:302.png' }}
            style={{ width: 16, height: 20 }}
            contentFit="contain"
          />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Brand Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroRow}>
            <Image
              source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/0be76e07c3b7417178d2d312ceb20a9210fb2dc1.jpg' }}
              style={styles.heroLogo}
              contentFit="cover"
            />
            <Text style={styles.heroTitle}>Co-Ride</Text>
          </View>
          <Text style={styles.heroDesc}>
            {'Find neighbors headed your way. Beat the Silk Board traffic together, save costs, and reduce carbon.'}
          </Text>
        </View>

        {/* Route Search Card */}
        <View style={styles.routeCard}>
          <View style={styles.routeHeader}>
            <Image
              source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:167.png' }}
              style={{ width: 18, height: 18 }}
              contentFit="contain"
            />
            <Text style={styles.routeLabel}>Current Route</Text>
          </View>

          <View style={styles.routeDivider} />

          <View style={styles.routeRow}>
            <View style={[styles.routeDot, { backgroundColor: Colors.primary }]} />
            <Text style={styles.routeStop}>Koramangala 4th Block</Text>
          </View>

          <View style={styles.verticalLine} />

          <View style={styles.routeRow}>
            <View style={[styles.routeDot, { backgroundColor: Colors.blueMid }]} />
            <Text style={styles.routeStop}>Electronic City Phase 1</Text>
          </View>
        </View>

        {/* Date Card */}
        <View style={[styles.dateCard]}>
          <Image
            source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:183.png' }}
            style={{ width: 27, height: 30, alignSelf: 'center' }}
            contentFit="contain"
          />
          <Text style={styles.dateText}>Today</Text>
          <Text style={styles.dateSubText}>Oct 24, 08:30 AM</Text>
        </View>

        {/* Nearby Pools Section */}
        <View style={styles.poolSection}>
          <View style={styles.poolHeader}>
            <Text style={styles.poolTitle}>Nearby Pools</Text>
            <Text style={styles.poolCount}>12 Available</Text>
          </View>

          {/* Ride Card 1 */}
          <View style={[styles.rideCard, { backgroundColor: Colors.white }]}>
            {/* Driver info */}
            <View style={styles.rideTop}>
              <View style={styles.driverInfo}>
                <View style={styles.driverAvatarWrap}>
                  <Image
                    source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/d06be186ecd39782b938b9795f54c3372c152d1d.jpg' }}
                    style={styles.driverAvatar}
                    contentFit="cover"
                  />
                </View>
                <View>
                  <Text style={styles.driverName}>Meera K.</Text>
                  <View style={styles.ratingRow}>
                    <Image
                      source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:204.png' }}
                      style={{ width: 11.7, height: 11.1 }}
                      contentFit="contain"
                    />
                    <Text style={styles.ratingText}>4.9 • 120 rides</Text>
                  </View>
                </View>
              </View>
              <View style={styles.co2Badge}>
                <Image
                  source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:209.png' }}
                  style={{ width: 9.9, height: 9.9 }}
                  contentFit="contain"
                />
                <Text style={styles.co2Text}>-2.4kg CO2</Text>
              </View>
            </View>

            {/* Route detail */}
            <View style={styles.routeDetail}>
              <View style={styles.routeVertical}>
                <LinearGradient
                  colors={['#006156', '#006496']}
                  style={styles.verticalGradLine}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                />
              </View>
              <View style={styles.routeStops}>
                <View style={styles.stopRow}>
                  <Text style={styles.stopLabel}>Departure</Text>
                  <Text style={styles.stopValue}>08:45 AM • Koramangala</Text>
                </View>
                <View style={styles.stopDivider} />
                <View style={styles.stopRow}>
                  <Text style={styles.stopLabel}>Arrival</Text>
                  <Text style={styles.stopValue}>09:45 AM • Electronic City</Text>
                </View>
              </View>
            </View>

            {/* Bottom row */}
            <View style={styles.rideBottom}>
              <View style={styles.avatarStack}>
                <View style={[styles.miniAvatar, { backgroundColor: '#7fc5fd' }]}>
                  <Text style={[styles.miniAvatarText, { color: '#00517b' }]}>AN</Text>
                </View>
                <View style={[styles.miniAvatar, { backgroundColor: '#497b09', marginLeft: -8 }]}>
                  <Text style={[styles.miniAvatarText, { color: '#d5ffa7' }]}>MK</Text>
                </View>
                <View style={[styles.miniAvatar, { backgroundColor: Colors.avatarBg, marginLeft: -8 }]}>
                  <Image
                    source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:233.png' }}
                    style={{ width: 9.3, height: 9.3 }}
                    contentFit="contain"
                  />
                </View>
                <View style={[styles.miniAvatar, { backgroundColor: Colors.avatarBg, marginLeft: -8 }]}>
                  <Image
                    source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:237.png' }}
                    style={{ width: 9.3, height: 9.3 }}
                    contentFit="contain"
                  />
                </View>
              </View>
              <Pressable
                style={[styles.joinBtn, { backgroundColor: Colors.primary }]}
                onPress={() => router.push({
                  pathname: '/ride-booking',
                  params: {
                    driverName: 'Meera K.',
                    driverAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/d06be186ecd39782b938b9795f54c3372c152d1d.jpg',
                    driverRating: '4.9',
                    driverRides: '120',
                    departure: 'Koramangala 4th Block',
                    arrival: 'Electronic City Phase 1',
                    departureTime: '08:45 AM',
                    arrivalTime: '09:45 AM',
                    co2Saving: '2.4',
                    fare: '120',
                    seatsLeft: '3',
                  },
                })}
              >
                <Text style={[styles.joinBtnText, { color: Colors.white }]}>Join Pool</Text>
              </Pressable>
            </View>
          </View>

          {/* Ride Card 2 */}
          <View style={[styles.rideCard, { backgroundColor: Colors.surfaceAlt }]}>
            <View style={styles.rideTop}>
              <View style={styles.driverInfo}>
                <View style={styles.driverAvatarWrap}>
                  <Image
                    source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/a5a155c18c79b188e905538f4a83210ff81e2593.jpg' }}
                    style={styles.driverAvatar}
                    contentFit="cover"
                  />
                </View>
                <View>
                  <Text style={styles.driverName}>Alok GS.</Text>
                  <View style={styles.ratingRow}>
                    <Image
                      source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:250.png' }}
                      style={{ width: 11.7, height: 11.1 }}
                      contentFit="contain"
                    />
                    <Text style={styles.ratingText}>4.8 • 42 rides</Text>
                  </View>
                </View>
              </View>
              <View style={styles.co2Badge}>
                <Image
                  source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:255.png' }}
                  style={{ width: 9.9, height: 9.9 }}
                  contentFit="contain"
                />
                <Text style={styles.co2Text}>-1.8kg CO2</Text>
              </View>
            </View>

            <View style={styles.routeDetail}>
              <View style={styles.routeVertical}>
                <LinearGradient
                  colors={['#006156', '#006496']}
                  style={styles.verticalGradLine}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                />
              </View>
              <View style={styles.routeStops}>
                <View style={styles.stopRow}>
                  <Text style={styles.stopLabel}>Departure</Text>
                  <Text style={styles.stopValue}>3:10 PM • Shivamogga</Text>
                </View>
                <View style={styles.stopDivider} />
                <View style={styles.stopRow}>
                  <Text style={styles.stopLabel}>Arrival</Text>
                  <Text style={styles.stopValue}>10:15 AM • Electronic City</Text>
                </View>
              </View>
            </View>

            <View style={styles.rideBottom}>
              <View style={styles.seatsRow}>
                <Image
                  source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:272.png' }}
                  style={{ width: 12, height: 20 }}
                  contentFit="contain"
                />
                <Text style={styles.seatsText}>3 seats left</Text>
              </View>
              <Pressable
                style={[styles.joinBtn, { backgroundColor: Colors.blueLight }]}
                onPress={() => router.push({
                  pathname: '/ride-booking',
                  params: {
                    driverName: 'Alok GS.',
                    driverAvatar: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/a5a155c18c79b188e905538f4a83210ff81e2593.jpg',
                    driverRating: '4.8',
                    driverRides: '42',
                    departure: 'Shivamogga',
                    arrival: 'Electronic City Phase 1',
                    departureTime: '3:10 PM',
                    arrivalTime: '10:15 AM',
                    co2Saving: '1.8',
                    fare: '95',
                    seatsLeft: '3',
                  },
                })}
              >
                <Text style={[styles.joinBtnText, { color: '#00517b' }]}>Join Pool</Text>
              </Pressable>
            </View>
          </View>

          {/* Eco Impact Card */}
          <LinearGradient
            colors={['#366000', '#497b09']}
            style={styles.ecoCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.ecoLeafBg}>
              <Image
                source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:279.png' }}
                style={{ width: 135, height: 150, opacity: 0.1 }}
                contentFit="contain"
              />
            </View>
            <Text style={styles.ecoTitle}>
              {'Better for\nBengaluru,\nlighter on your\nwallet.'}
            </Text>
            <Text style={styles.ecoDesc}>
              {'Our community saved\n420kg of CO2 this week alone.'}
            </Text>
            <View style={styles.ecoBtn}>
              <Text style={styles.ecoBtnText}>View My Impact</Text>
              <Image
                source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:289.png' }}
                style={{ width: 16, height: 16 }}
                contentFit="contain"
              />
            </View>
          </LinearGradient>
        </View>
      </ScrollView>

      {/* FAB */}
      <Pressable style={[styles.fab, { bottom: insets.bottom + 90 }]}>
        <Image
          source={{ uri: 'https://cdn-ai.onspace.ai/onspace/figma/cxM1apJc3lTLRH6lpdyuWA/1:293.png' }}
          style={{ width: 17.5, height: 17.5 }}
          contentFit="contain"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: 'rgba(236,253,245,0.95)',
    paddingHorizontal: 24,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarBorder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#8cf5e4',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImg: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  headerBrand: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primaryDark,
    letterSpacing: -0.5,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 96,
    paddingHorizontal: 24,
    gap: 24,
  },
  heroSection: {
    gap: 8,
    paddingTop: 16,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  heroLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.9,
    lineHeight: 40,
  },
  heroDesc: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.darkMid,
    lineHeight: 26,
  },
  routeCard: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: Colors.dark,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.08,
        shadowRadius: 40,
      },
      android: { elevation: 6 },
    }),
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 8,
  },
  routeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 1.4,
  },
  routeDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 8,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  routeStop: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.dark,
    lineHeight: 28,
  },
  verticalLine: {
    width: 1,
    height: 16,
    backgroundColor: Colors.border,
    marginLeft: 3.5,
    marginVertical: 4,
  },
  dateCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.tealBg,
    lineHeight: 28,
  },
  dateSubText: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.tealBg,
    opacity: 0.9,
    lineHeight: 20,
  },
  poolSection: {
    gap: 24,
  },
  poolHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  poolTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.dark,
    lineHeight: 32,
  },
  poolCount: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 0.7,
  },
  rideCard: {
    borderRadius: 24,
    padding: 24,
    gap: 23,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Platform.select({
      ios: {
        shadowColor: Colors.dark,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.08,
        shadowRadius: 40,
      },
      android: { elevation: 6 },
    }),
  },
  rideTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  driverAvatarWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.avatarBg,
    overflow: 'hidden',
  },
  driverAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.dark,
    lineHeight: 24,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.muted,
    lineHeight: 16,
  },
  co2Badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.greenBright,
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  co2Text: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0e2000',
    letterSpacing: 1,
  },
  routeDetail: {
    flexDirection: 'row',
    gap: 24,
  },
  routeVertical: {
    width: 1.5,
    alignItems: 'center',
    marginLeft: 8,
  },
  verticalGradLine: {
    width: 1.5,
    height: 80,
    opacity: 0.3,
  },
  routeStops: {
    flex: 1,
    gap: 15,
  },
  stopRow: {
    gap: 0,
  },
  stopLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.muted,
    letterSpacing: 0.6,
    lineHeight: 16.5,
  },
  stopValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.dark,
    lineHeight: 24,
  },
  stopDivider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  rideBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 17,
    borderTopWidth: 1,
    borderTopColor: '#dfe3e1',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniAvatarText: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  joinBtn: {
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  joinBtnText: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
  },
  seatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  seatsText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.darkMid,
    lineHeight: 20,
  },
  ecoCard: {
    borderRadius: 40,
    padding: 32,
    overflow: 'hidden',
    gap: 8,
  },
  ecoLeafBg: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  ecoTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.greenLight,
    lineHeight: 37.5,
  },
  ecoDesc: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.greenLight,
    lineHeight: 24,
    paddingBottom: 8,
  },
  ecoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(213,255,167,0.1)',
    borderWidth: 1,
    borderColor: Colors.greenLight,
    borderRadius: 9999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  ecoBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.greenLight,
    lineHeight: 24,
  },
  fab: {
    position: 'absolute',
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 25 },
        shadowOpacity: 0.5,
        shadowRadius: 50,
      },
      android: { elevation: 16 },
    }),
  },
});
