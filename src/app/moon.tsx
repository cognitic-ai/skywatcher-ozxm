import { ScrollView, Text, View, Pressable } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";
import * as Location from "expo-location";
import { Astronomy } from "astronomy-engine";

interface MoonData {
  phase: number;
  altitude: number;
  azimuth: number;
  visible: boolean;
  age: number;
  distance: number;
  nextPhases: Array<{
    name: string;
    date: Date;
    emoji: string;
  }>;
}

export default function MoonRoute() {
  const [moonData, setMoonData] = useState<MoonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    loadMoonData();
  }, []);

  const loadMoonData = async () => {
    try {
      // Get location
      const { status } = await Location.requestForegroundPermissionsAsync();
      let userLocation = null;

      if (status === 'granted') {
        const position = await Location.getCurrentPositionAsync({});
        userLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
      } else {
        userLocation = { latitude: 40.7128, longitude: -74.0060 };
      }

      setLocation(userLocation);
      const now = new Date();
      const observer = new Astronomy.Observer(userLocation.latitude, userLocation.longitude, 0);

      // Calculate moon data
      const moonPos = Astronomy.MoonPosition(now);
      const moonPhase = Astronomy.MoonPhase(now);
      const horiz = Astronomy.Horizon(now, observer, moonPos.ra, moonPos.dec, 'normal');

      // Calculate upcoming moon phases (next 4 phases)
      const nextPhases = [];
      const phaseNames = ['New Moon', 'First Quarter', 'Full Moon', 'Third Quarter'];
      const phaseEmojis = ['🌑', '🌓', '🌕', '🌗'];

      for (let i = 0; i < 4; i++) {
        try {
          let phaseDate;
          switch (i) {
            case 0: // New Moon
              phaseDate = Astronomy.SearchMoonPhase(0, now, 40);
              break;
            case 1: // First Quarter
              phaseDate = Astronomy.SearchMoonPhase(90, now, 40);
              break;
            case 2: // Full Moon
              phaseDate = Astronomy.SearchMoonPhase(180, now, 40);
              break;
            case 3: // Third Quarter
              phaseDate = Astronomy.SearchMoonPhase(270, now, 40);
              break;
          }

          if (phaseDate) {
            nextPhases.push({
              name: phaseNames[i],
              date: phaseDate.date,
              emoji: phaseEmojis[i],
            });
          }
        } catch (e) {
          // Skip if phase calculation fails
        }
      }

      // Sort by date
      nextPhases.sort((a, b) => a.date.getTime() - b.date.getTime());

      setMoonData({
        phase: moonPhase,
        altitude: horiz.altitude,
        azimuth: horiz.azimuth,
        visible: horiz.altitude > 0,
        age: (moonPhase * 29.53) / 1, // Approximate age in days
        distance: moonPos.dist || 384400, // km
        nextPhases: nextPhases.slice(0, 4), // Next 4 phases
      });
    } catch (error) {
      console.log('Error loading moon data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMoonPhaseEmoji = (phase: number) => {
    if (phase < 0.05) return "🌑"; // New Moon
    if (phase < 0.25) return "🌒"; // Waxing Crescent
    if (phase < 0.3) return "🌓"; // First Quarter
    if (phase < 0.55) return "🌔"; // Waxing Gibbous
    if (phase < 0.6) return "🌕"; // Full Moon
    if (phase < 0.8) return "🌖"; // Waning Gibbous
    if (phase < 0.95) return "🌗"; // Third Quarter
    return "🌘"; // Waning Crescent
  };

  const getMoonPhaseName = (phase: number) => {
    if (phase < 0.05) return "New Moon";
    if (phase < 0.25) return "Waxing Crescent";
    if (phase < 0.3) return "First Quarter";
    if (phase < 0.55) return "Waxing Gibbous";
    if (phase < 0.6) return "Full Moon";
    if (phase < 0.8) return "Waning Gibbous";
    if (phase < 0.95) return "Third Quarter";
    return "Waning Crescent";
  };

  const getDirectionText = (azimuth: number) => {
    if (azimuth < 22.5 || azimuth >= 337.5) return "North";
    if (azimuth < 67.5) return "Northeast";
    if (azimuth < 112.5) return "East";
    if (azimuth < 157.5) return "Southeast";
    if (azimuth < 202.5) return "South";
    if (azimuth < 247.5) return "Southwest";
    if (azimuth < 292.5) return "West";
    return "Northwest";
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{
          flex: 1,
          backgroundColor: AC.systemBackground as any,
        }}
      >
        <View style={{ padding: 16, alignItems: "center", justifyContent: "center", minHeight: 200 }}>
          <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
            Loading lunar data...
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        backgroundColor: AC.systemBackground as any,
      }}
    >
      <View style={{ padding: 16 }}>
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: AC.label as any,
            marginBottom: 8,
          }}
        >
          Moon Phases
        </Text>

        {location && (
          <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14, marginBottom: 20 }}>
            📍 Lat: {location.latitude.toFixed(2)}, Lon: {location.longitude.toFixed(2)}
          </Text>
        )}

        {moonData && (
          <>
            {/* Current Moon Phase */}
            <View
              style={{
                backgroundColor: AC.secondarySystemBackground as any,
                padding: 20,
                borderRadius: 12,
                marginBottom: 16,
                borderCurve: 'continuous',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 60, marginBottom: 8 }}>
                {getMoonPhaseEmoji(moonData.phase)}
              </Text>
              <Text style={{ fontSize: 22, fontWeight: "600", color: AC.label as any, marginBottom: 4 }}>
                {getMoonPhaseName(moonData.phase)}
              </Text>
              <Text style={{ fontSize: 18, color: AC.secondaryLabel as any, marginBottom: 8 }}>
                {(moonData.phase * 100).toFixed(1)}% illuminated
              </Text>
              <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14 }}>
                Age: {moonData.age.toFixed(1)} days
              </Text>
            </View>

            {/* Moon Position */}
            <View
              style={{
                backgroundColor: AC.secondarySystemBackground as any,
                padding: 16,
                borderRadius: 12,
                marginBottom: 16,
                borderCurve: 'continuous',
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 12 }}>
                🌙 Current Position
              </Text>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500" }}>
                  Visibility
                </Text>
                <Text style={{
                  color: moonData.visible ? AC.systemGreen as any : AC.systemRed as any,
                  fontSize: 16,
                  fontWeight: "500"
                }}>
                  {moonData.visible ? "Above horizon" : "Below horizon"}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ color: AC.label as any, fontSize: 16 }}>
                  Direction
                </Text>
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
                  {getDirectionText(moonData.azimuth)}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ color: AC.label as any, fontSize: 16 }}>
                  Altitude
                </Text>
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
                  {moonData.altitude.toFixed(1)}°
                </Text>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: AC.label as any, fontSize: 16 }}>
                  Distance
                </Text>
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
                  {Math.round(moonData.distance).toLocaleString()} km
                </Text>
              </View>
            </View>

            {/* Upcoming Phases */}
            <View
              style={{
                backgroundColor: AC.secondarySystemBackground as any,
                padding: 16,
                borderRadius: 12,
                marginBottom: 16,
                borderCurve: 'continuous',
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 12 }}>
                🗓️ Upcoming Phases
              </Text>

              {moonData.nextPhases.map((phase, index) => (
                <View
                  key={index}
                  style={{
                    backgroundColor: AC.systemBackground as any,
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 8,
                    borderCurve: 'continuous',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 20 }}>{phase.emoji}</Text>
                    <View style={{ marginLeft: 12, flex: 1 }}>
                      <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500" }}>
                        {phase.name}
                      </Text>
                      <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                        {formatDate(phase.date)}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            {/* Observation Tips */}
            <View
              style={{
                backgroundColor: AC.systemBlue as any,
                padding: 16,
                borderRadius: 12,
                marginBottom: 16,
                borderCurve: 'continuous',
                opacity: 0.9,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "600", color: 'white', marginBottom: 8 }}>
                💡 Observation Tips
              </Text>
              <Text style={{ color: 'white', fontSize: 14 }}>
                {moonData.visible
                  ? `The moon is currently ${getDirectionText(moonData.azimuth)} at ${moonData.altitude.toFixed(1)}° altitude. ${moonData.phase < 0.1 ? 'New moon - great time for deep sky observation!' : moonData.phase > 0.9 ? 'Full moon - excellent for lunar surface details!' : 'Good time for observing lunar features!'}`
                  : `The moon is currently below the horizon. ${moonData.phase < 0.3 ? 'Dark skies are perfect for deep sky objects!' : 'When it rises, it will be a great time for lunar observation.'}`}
              </Text>
            </View>
          </>
        )}

        <Pressable
          onPress={loadMoonData}
          style={{
            backgroundColor: AC.systemBlue as any,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
            Refresh Lunar Data
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}