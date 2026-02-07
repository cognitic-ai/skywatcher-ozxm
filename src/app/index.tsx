import { ScrollView, Text, View, Pressable } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";
import * as Location from "expo-location";
import { Astronomy } from "astronomy-engine";

interface SkyData {
  sun: any;
  moon: any;
  planets: any[];
  location: { latitude: number; longitude: number } | null;
}

export default function SkyTonightRoute() {
  const [skyData, setSkyData] = useState<SkyData>({
    sun: null,
    moon: null,
    planets: [],
    location: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSkyData();
  }, []);

  const loadSkyData = async () => {
    try {
      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      let location = null;

      if (status === 'granted') {
        const position = await Location.getCurrentPositionAsync({});
        location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
      } else {
        // Default to New York if no location permission
        location = { latitude: 40.7128, longitude: -74.0060 };
      }

      const now = new Date();
      const observer = new Astronomy.Observer(location.latitude, location.longitude, 0);

      // Calculate sun position
      const sun = Astronomy.SunPosition(now);

      // Calculate moon position and phase
      const moonPos = Astronomy.MoonPosition(now);
      const moonPhase = Astronomy.MoonPhase(now);

      // Calculate planet positions
      const planetNames = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
      const planets = planetNames.map(name => {
        const body = name as any;
        const pos = Astronomy.Equator(body, now, observer, true, true);
        const horiz = Astronomy.Horizon(now, observer, pos.ra, pos.dec, 'normal');
        return {
          name,
          altitude: horiz.altitude,
          azimuth: horiz.azimuth,
          visible: horiz.altitude > 0,
          ra: pos.ra,
          dec: pos.dec,
        };
      });

      setSkyData({
        sun: { ...sun, horizon: Astronomy.Horizon(now, observer, sun.ra, sun.dec, 'normal') },
        moon: {
          ...moonPos,
          phase: moonPhase,
          horizon: Astronomy.Horizon(now, observer, moonPos.ra, moonPos.dec, 'normal')
        },
        planets,
        location,
      });
    } catch (error) {
      console.log('Error loading sky data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (hours: number) => {
    const h = Math.floor(Math.abs(hours));
    const m = Math.floor((Math.abs(hours) - h) * 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  const getMoonPhaseEmoji = (phase: number) => {
    if (phase < 0.1) return "🌑"; // New Moon
    if (phase < 0.3) return "🌒"; // Waxing Crescent
    if (phase < 0.6) return "🌓"; // First Quarter
    if (phase < 0.8) return "🌔"; // Waxing Gibbous
    if (phase < 1.0) return "🌕"; // Full Moon
    return "🌑";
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
            Loading sky data...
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
          Sky Tonight
        </Text>

        {skyData.location && (
          <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14, marginBottom: 20 }}>
            📍 Lat: {skyData.location.latitude.toFixed(2)}, Lon: {skyData.location.longitude.toFixed(2)}
          </Text>
        )}

        {/* Sun Section */}
        {skyData.sun && (
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              padding: 16,
              borderRadius: 12,
              marginBottom: 16,
              borderCurve: 'continuous',
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 8 }}>
              ☀️ Sun
            </Text>
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
              Altitude: {skyData.sun.horizon.altitude > 0 ? 'Above horizon' : 'Below horizon'}
              ({skyData.sun.horizon.altitude.toFixed(1)}°)
            </Text>
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
              {skyData.sun.horizon.altitude > 0 ? '🌞 Daytime' : '🌙 Nighttime'}
            </Text>
          </View>
        )}

        {/* Moon Section */}
        {skyData.moon && (
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              padding: 16,
              borderRadius: 12,
              marginBottom: 16,
              borderCurve: 'continuous',
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 8 }}>
              {getMoonPhaseEmoji(skyData.moon.phase)} Moon
            </Text>
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
              Phase: {(skyData.moon.phase * 100).toFixed(0)}% illuminated
            </Text>
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
              Altitude: {skyData.moon.horizon.altitude.toFixed(1)}°
              {skyData.moon.horizon.altitude > 0 ? ' (Visible)' : ' (Below horizon)'}
            </Text>
          </View>
        )}

        {/* Planets Section */}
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
            🪐 Planets Tonight
          </Text>

          {skyData.planets.filter(p => p.visible).length > 0 ? (
            skyData.planets.filter(p => p.visible).map(planet => (
              <View key={planet.name} style={{ marginBottom: 8 }}>
                <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500" }}>
                  {planet.name}
                </Text>
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                  Altitude: {planet.altitude.toFixed(1)}° | Azimuth: {planet.azimuth.toFixed(1)}°
                </Text>
              </View>
            ))
          ) : (
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
              No planets visible above the horizon right now
            </Text>
          )}
        </View>

        {/* All Planets Status */}
        <View
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            padding: 16,
            borderRadius: 12,
            marginBottom: 16,
            borderCurve: 'continuous',
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", color: AC.label as any, marginBottom: 12 }}>
            All Planets
          </Text>

          {skyData.planets.map(planet => (
            <View key={planet.name} style={{ marginBottom: 8 }}>
              <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500" }}>
                {planet.visible ? "✅" : "❌"} {planet.name}
              </Text>
              <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                {planet.visible ? "Above horizon" : "Below horizon"}
                {" • "}Alt: {planet.altitude.toFixed(1)}°
              </Text>
            </View>
          ))}
        </View>

        <Pressable
          onPress={loadSkyData}
          style={{
            backgroundColor: AC.systemBlue as any,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
            Refresh Sky Data
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
