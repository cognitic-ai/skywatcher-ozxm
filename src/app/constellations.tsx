import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";

interface Constellation {
  name: string;
  latin: string;
  abbreviation: string;
  season: 'Winter' | 'Spring' | 'Summer' | 'Autumn' | 'Year-round';
  hemisphere: 'Northern' | 'Southern' | 'Both';
  brightStars: string[];
  mythology: string;
  description: string;
  bestViewing: string;
  magnitude: number;
}

export default function ConstellationsRoute() {
  const [constellations, setConstellations] = useState<Constellation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeason, setSelectedSeason] = useState<string>('All');

  useEffect(() => {
    loadConstellations();
  }, []);

  const loadConstellations = () => {
    const constellationData: Constellation[] = [
      {
        name: "Orion",
        latin: "Orion",
        abbreviation: "Ori",
        season: "Winter",
        hemisphere: "Both",
        brightStars: ["Betelgeuse", "Rigel", "Bellatrix", "Mintaka", "Alnilam", "Alnitak"],
        mythology: "The mighty hunter in Greek mythology, placed in the sky by Zeus.",
        description: "One of the most recognizable constellations, featuring the famous Belt of Orion and the Orion Nebula.",
        bestViewing: "December to March, visible worldwide",
        magnitude: 1.8,
      },
      {
        name: "Ursa Major",
        latin: "Ursa Major",
        abbreviation: "UMa",
        season: "Year-round",
        hemisphere: "Northern",
        brightStars: ["Dubhe", "Merak", "Phecda", "Megrez", "Alioth", "Mizar", "Alkaid"],
        mythology: "The Great Bear, transformed by Zeus to protect her from Hera's wrath.",
        description: "Contains the famous Big Dipper asterism, used for navigation to find Polaris.",
        bestViewing: "Circumpolar in northern latitudes, best in spring",
        magnitude: 2.0,
      },
      {
        name: "Cassiopeia",
        latin: "Cassiopeia",
        abbreviation: "Cas",
        season: "Year-round",
        hemisphere: "Northern",
        brightStars: ["Schedar", "Caph", "Gamma Cassiopeiae", "Ruchbah", "Segin"],
        mythology: "The vain queen who boasted about her beauty, punished by Poseidon.",
        description: "Distinctive W-shaped constellation, circumpolar in northern skies.",
        bestViewing: "Circumpolar in northern latitudes, best in autumn",
        magnitude: 2.2,
      },
      {
        name: "Leo",
        latin: "Leo",
        abbreviation: "Leo",
        season: "Spring",
        hemisphere: "Both",
        brightStars: ["Regulus", "Denebola", "Algieba", "Zosma"],
        mythology: "The Nemean Lion, slain by Hercules as his first labor.",
        description: "Features the distinctive Sickle asterism and the bright star Regulus.",
        bestViewing: "March to June, best in April",
        magnitude: 1.4,
      },
      {
        name: "Cygnus",
        latin: "Cygnus",
        abbreviation: "Cyg",
        season: "Summer",
        hemisphere: "Northern",
        brightStars: ["Deneb", "Albireo", "Gamma Cygni", "Delta Cygni"],
        mythology: "The swan, Zeus in disguise when he visited Leda.",
        description: "Forms the Northern Cross, lying along the Milky Way with many deep-sky objects.",
        bestViewing: "June to September, best in August",
        magnitude: 1.3,
      },
      {
        name: "Scorpius",
        latin: "Scorpius",
        abbreviation: "Sco",
        season: "Summer",
        hemisphere: "Southern",
        brightStars: ["Antares", "Shaula", "Sargas", "Dschubba"],
        mythology: "The scorpion that killed Orion, placed opposite in the sky.",
        description: "Distinctive curved shape resembling a scorpion, rich in star clusters.",
        bestViewing: "June to August, best in July",
        magnitude: 1.1,
      },
      {
        name: "Pegasus",
        latin: "Pegasus",
        abbreviation: "Peg",
        season: "Autumn",
        hemisphere: "Northern",
        brightStars: ["Markab", "Scheat", "Algenib", "Enif"],
        mythology: "The winged horse that sprang from Medusa's blood.",
        description: "Features the Great Square of Pegasus, a useful navigation asterism.",
        bestViewing: "September to December, best in October",
        magnitude: 2.5,
      },
      {
        name: "Andromeda",
        latin: "Andromeda",
        abbreviation: "And",
        season: "Autumn",
        hemisphere: "Northern",
        brightStars: ["Alpheratz", "Mirach", "Almach"],
        mythology: "The princess chained to a rock, saved by Perseus from the sea monster.",
        description: "Contains the famous Andromeda Galaxy (M31), our nearest galactic neighbor.",
        bestViewing: "September to December, best in November",
        magnitude: 2.1,
      },
    ];

    setConstellations(constellationData);
  };

  const seasons = ['All', 'Spring', 'Summer', 'Autumn', 'Winter', 'Year-round'];

  const filteredConstellations = constellations.filter(constellation => {
    const matchesSearch = constellation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      constellation.latin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      constellation.brightStars.some(star => star.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSeason = selectedSeason === 'All' || constellation.season === selectedSeason;

    return matchesSearch && matchesSeason;
  });

  const getSeasonEmoji = (season: string) => {
    switch (season) {
      case 'Spring': return '🌸';
      case 'Summer': return '☀️';
      case 'Autumn': return '🍂';
      case 'Winter': return '❄️';
      case 'Year-round': return '🔄';
      default: return '⭐';
    }
  };

  const getHemisphereEmoji = (hemisphere: string) => {
    switch (hemisphere) {
      case 'Northern': return '🧭';
      case 'Southern': return '🗺️';
      case 'Both': return '🌍';
      default: return '📍';
    }
  };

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
          Constellations
        </Text>

        <Text style={{ color: AC.secondaryLabel as any, fontSize: 16, marginBottom: 20 }}>
          Explore the star patterns and stories of the night sky
        </Text>

        {/* Search Bar */}
        <View style={{ marginBottom: 16 }}>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search constellations or stars..."
            placeholderTextColor={AC.placeholderText as any}
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              padding: 12,
              borderRadius: 8,
              borderCurve: 'continuous',
              color: AC.label as any,
              fontSize: 16,
            }}
          />
        </View>

        {/* Season Filter */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500", marginBottom: 8 }}>
            Season
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {seasons.map(season => (
              <Pressable
                key={season}
                onPress={() => setSelectedSeason(season)}
                style={{
                  backgroundColor: selectedSeason === season ? AC.systemBlue as any : AC.secondarySystemBackground as any,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 6,
                  marginRight: 8,
                  borderCurve: 'continuous',
                }}
              >
                <Text style={{
                  color: selectedSeason === season ? 'white' : AC.label as any,
                  fontSize: 14,
                  fontWeight: selectedSeason === season ? '600' : '400',
                }}>
                  {getSeasonEmoji(season)} {season}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Constellations List */}
        <View
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 16 }}>
            ✨ Star Patterns ({filteredConstellations.length})
          </Text>

          {filteredConstellations.length > 0 ? (
            filteredConstellations.map(constellation => (
              <View
                key={constellation.abbreviation}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 16,
                  borderRadius: 8,
                  marginBottom: 12,
                  borderCurve: 'continuous',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Text style={{ color: AC.label as any, fontSize: 20, fontWeight: "700", flex: 1 }}>
                    {constellation.name}
                  </Text>
                  <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14, fontWeight: "500" }}>
                    {constellation.abbreviation}
                  </Text>
                </View>

                <Text style={{ color: AC.secondaryLabel as any, fontSize: 14, marginBottom: 12, fontStyle: 'italic' }}>
                  {constellation.description}
                </Text>

                {/* Info Tags */}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  <View style={{
                    backgroundColor: AC.tertiarySystemBackground as any,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 4,
                    borderCurve: 'continuous',
                  }}>
                    <Text style={{ color: AC.secondaryLabel as any, fontSize: 12 }}>
                      {getSeasonEmoji(constellation.season)} {constellation.season}
                    </Text>
                  </View>
                  <View style={{
                    backgroundColor: AC.tertiarySystemBackground as any,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 4,
                    borderCurve: 'continuous',
                  }}>
                    <Text style={{ color: AC.secondaryLabel as any, fontSize: 12 }}>
                      {getHemisphereEmoji(constellation.hemisphere)} {constellation.hemisphere}
                    </Text>
                  </View>
                  <View style={{
                    backgroundColor: AC.tertiarySystemBackground as any,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 4,
                    borderCurve: 'continuous',
                  }}>
                    <Text style={{ color: AC.secondaryLabel as any, fontSize: 12 }}>
                      ✨ Mag {constellation.magnitude}
                    </Text>
                  </View>
                </View>

                {/* Best Viewing */}
                <View style={{ marginBottom: 12 }}>
                  <Text style={{ color: AC.label as any, fontSize: 14, fontWeight: "500", marginBottom: 2 }}>
                    🔭 Best Viewing
                  </Text>
                  <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                    {constellation.bestViewing}
                  </Text>
                </View>

                {/* Bright Stars */}
                <View style={{ marginBottom: 12 }}>
                  <Text style={{ color: AC.label as any, fontSize: 14, fontWeight: "500", marginBottom: 4 }}>
                    ⭐ Bright Stars
                  </Text>
                  <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                    {constellation.brightStars.join(' • ')}
                  </Text>
                </View>

                {/* Mythology */}
                <View>
                  <Text style={{ color: AC.label as any, fontSize: 14, fontWeight: "500", marginBottom: 4 }}>
                    📚 Mythology
                  </Text>
                  <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                    {constellation.mythology}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16, textAlign: 'center', fontStyle: 'italic' }}>
              No constellations found matching your search.
            </Text>
          )}
        </View>

        {/* Observation Tips */}
        <View
          style={{
            backgroundColor: AC.systemIndigo as any,
            padding: 16,
            borderRadius: 12,
            marginTop: 16,
            borderCurve: 'continuous',
            opacity: 0.9,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", color: 'white', marginBottom: 8 }}>
            🌟 Stargazing Tips
          </Text>
          <Text style={{ color: 'white', fontSize: 14 }}>
            • Find a dark location away from city lights{'\n'}
            • Allow 20-30 minutes for your eyes to adjust to darkness{'\n'}
            • Use red light to preserve night vision{'\n'}
            • Start with easy-to-find patterns like the Big Dipper{'\n'}
            • Use star charts or apps to identify constellations
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}