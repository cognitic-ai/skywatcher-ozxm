import { ScrollView, Text, View, Pressable } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";
import * as Location from "expo-location";
import { Astronomy } from "astronomy-engine";

interface Planet {
  name: string;
  altitude: number;
  azimuth: number;
  visible: boolean;
  ra: number;
  dec: number;
  distance: number;
  magnitude: number;
  emoji: string;
  description: string;
}

export default function PlanetsRoute() {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    loadPlanetData();
  }, []);

  const loadPlanetData = async () => {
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

      const planetInfo = [
        { name: 'Mercury', emoji: '☿️', description: 'Closest to the Sun' },
        { name: 'Venus', emoji: '♀️', description: 'Brightest planet' },
        { name: 'Mars', emoji: '♂️', description: 'The Red Planet' },
        { name: 'Jupiter', emoji: '♃', description: 'Largest planet' },
        { name: 'Saturn', emoji: '♄', description: 'Planet with rings' },
        { name: 'Uranus', emoji: '♅', description: 'Ice giant' },
        { name: 'Neptune', emoji: '♆', description: 'Farthest planet' },
      ];

      const planetData = planetInfo.map(info => {
        const body = info.name as any;
        const pos = Astronomy.Equator(body, now, observer, true, true);
        const horiz = Astronomy.Horizon(now, observer, pos.ra, pos.dec, 'normal');

        return {
          name: info.name,
          altitude: horiz.altitude,
          azimuth: horiz.azimuth,
          visible: horiz.altitude > 0,
          ra: pos.ra,
          dec: pos.dec,
          distance: pos.dist || 0,
          magnitude: pos.vec?.x || 0, // Simplified magnitude
          emoji: info.emoji,
          description: info.description,
        };
      });

      setPlanets(planetData);
    } catch (error) {
      console.log('Error loading planet data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getVisibilityText = (altitude: number) => {
    if (altitude > 30) return "Excellent viewing";
    if (altitude > 15) return "Good viewing";
    if (altitude > 5) return "Low on horizon";
    if (altitude > -5) return "Just set/rising";
    return "Below horizon";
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
            Loading planetary data...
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
          Planets
        </Text>

        {location && (
          <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14, marginBottom: 20 }}>
            📍 Lat: {location.latitude.toFixed(2)}, Lon: {location.longitude.toFixed(2)}
          </Text>
        )}

        <Text style={{ color: AC.secondaryLabel as any, fontSize: 16, marginBottom: 20 }}>
          Current planetary positions and visibility
        </Text>

        {/* Visible Planets */}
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
            🌟 Visible Tonight
          </Text>

          {planets.filter(p => p.visible).length > 0 ? (
            planets.filter(p => p.visible).map(planet => (
              <View
                key={planet.name}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                  borderCurve: 'continuous',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 18 }}>{planet.emoji}</Text>
                  <Text style={{ color: AC.label as any, fontSize: 18, fontWeight: "600", marginLeft: 8 }}>
                    {planet.name}
                  </Text>
                </View>
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 14, marginBottom: 2 }}>
                  {planet.description}
                </Text>
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                  {getVisibilityText(planet.altitude)} • {getDirectionText(planet.azimuth)}
                </Text>
                <Text style={{ color: AC.tertiaryLabel as any, fontSize: 12 }}>
                  Alt: {planet.altitude.toFixed(1)}° • Az: {planet.azimuth.toFixed(1)}°
                </Text>
              </View>
            ))
          ) : (
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16 }}>
              No planets visible above the horizon right now
            </Text>
          )}
        </View>

        {/* All Planets */}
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
            🪐 All Planets
          </Text>

          {planets.map(planet => (
            <View
              key={planet.name}
              style={{
                backgroundColor: planet.visible ? AC.systemBackground as any : AC.tertiarySystemBackground as any,
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                borderCurve: 'continuous',
                opacity: planet.visible ? 1 : 0.7,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                <Text style={{ fontSize: 16 }}>{planet.emoji}</Text>
                <Text style={{
                  color: AC.label as any,
                  fontSize: 16,
                  fontWeight: "600",
                  marginLeft: 8,
                  flex: 1
                }}>
                  {planet.name}
                </Text>
                <Text style={{
                  color: planet.visible ? AC.systemGreen as any : AC.systemRed as any,
                  fontSize: 14,
                  fontWeight: "500"
                }}>
                  {planet.visible ? "Visible" : "Hidden"}
                </Text>
              </View>
              <Text style={{ color: AC.secondaryLabel as any, fontSize: 14, marginBottom: 2 }}>
                {planet.description}
              </Text>
              {planet.visible && (
                <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                  {getDirectionText(planet.azimuth)} • {planet.altitude.toFixed(1)}° altitude
                </Text>
              )}
              {!planet.visible && (
                <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14 }}>
                  {planet.altitude.toFixed(1)}° below horizon
                </Text>
              )}
            </View>
          ))}
        </View>

        <Pressable
          onPress={loadPlanetData}
          style={{
            backgroundColor: AC.systemBlue as any,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
            Refresh Planetary Data
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}