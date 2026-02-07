import { ScrollView, Text, View, Pressable, TextInput, Alert } from "react-native";
import { useState, useEffect } from "react";
import * as AC from "@bacons/apple-colors";

interface Observation {
  id: string;
  date: string;
  object: string;
  type: 'planet' | 'moon' | 'star' | 'constellation' | 'meteor' | 'satellite' | 'other';
  notes: string;
  location: string;
  conditions: string;
  timestamp: number;
}

export default function ObservationsRoute() {
  const [observations, setObservations] = useState<Observation[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newObservation, setNewObservation] = useState<Partial<Observation>>({
    object: '',
    type: 'planet',
    notes: '',
    location: '',
    conditions: '',
  });

  useEffect(() => {
    // Load observations from storage (in a real app, this would use AsyncStorage)
    loadObservations();
  }, []);

  const loadObservations = () => {
    // For demo purposes, add some sample observations
    const sampleObservations: Observation[] = [
      {
        id: '1',
        date: 'Feb 6, 2026',
        object: 'Jupiter',
        type: 'planet',
        notes: 'Clearly visible with 4 Galilean moons through telescope. Great detail on cloud bands.',
        location: 'Backyard',
        conditions: 'Clear sky, light pollution',
        timestamp: Date.now() - 86400000,
      },
      {
        id: '2',
        date: 'Feb 5, 2026',
        object: 'Orion Nebula (M42)',
        type: 'other',
        notes: 'Stunning view through 8" telescope. Trapezium cluster clearly visible.',
        location: 'Dark sky site',
        conditions: 'Excellent transparency',
        timestamp: Date.now() - 172800000,
      },
      {
        id: '3',
        date: 'Feb 4, 2026',
        object: 'Saturn',
        type: 'planet',
        notes: 'Rings clearly visible! Cassini division barely visible. Beautiful golden color.',
        location: 'Astronomy club',
        conditions: 'Good seeing',
        timestamp: Date.now() - 259200000,
      },
    ];

    setObservations(sampleObservations);
  };

  const objectTypes = [
    { value: 'planet', label: 'Planet', emoji: '🪐' },
    { value: 'moon', label: 'Moon', emoji: '🌙' },
    { value: 'star', label: 'Star', emoji: '⭐' },
    { value: 'constellation', label: 'Constellation', emoji: '✨' },
    { value: 'meteor', label: 'Meteor', emoji: '☄️' },
    { value: 'satellite', label: 'Satellite', emoji: '🛰️' },
    { value: 'other', label: 'Deep Sky', emoji: '🌌' },
  ];

  const getTypeEmoji = (type: string) => {
    return objectTypes.find(t => t.value === type)?.emoji || '🔭';
  };

  const addObservation = () => {
    if (!newObservation.object?.trim()) {
      Alert.alert('Error', 'Please enter an object name');
      return;
    }

    const observation: Observation = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      object: newObservation.object.trim(),
      type: newObservation.type as any || 'other',
      notes: newObservation.notes?.trim() || '',
      location: newObservation.location?.trim() || '',
      conditions: newObservation.conditions?.trim() || '',
      timestamp: Date.now(),
    };

    setObservations(prev => [observation, ...prev]);
    setNewObservation({
      object: '',
      type: 'planet',
      notes: '',
      location: '',
      conditions: '',
    });
    setShowAddForm(false);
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
          Observation Log
        </Text>

        <Text style={{ color: AC.secondaryLabel as any, fontSize: 16, marginBottom: 20 }}>
          Record and track your celestial observations
        </Text>

        {/* Add New Observation Button */}
        {!showAddForm && (
          <Pressable
            onPress={() => setShowAddForm(true)}
            style={{
              backgroundColor: AC.systemBlue as any,
              padding: 16,
              borderRadius: 12,
              borderCurve: 'continuous',
              alignItems: 'center',
              marginBottom: 20,
            }}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
              ➕ Add New Observation
            </Text>
          </Pressable>
        )}

        {/* Add Form */}
        {showAddForm && (
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              padding: 16,
              borderRadius: 12,
              marginBottom: 20,
              borderCurve: 'continuous',
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 16 }}>
              📝 New Observation
            </Text>

            {/* Object Name */}
            <View style={{ marginBottom: 12 }}>
              <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500", marginBottom: 4 }}>
                Object Name *
              </Text>
              <TextInput
                value={newObservation.object}
                onChangeText={(text) => setNewObservation(prev => ({ ...prev, object: text }))}
                placeholder="e.g., Jupiter, Orion Nebula, Saturn"
                placeholderTextColor={AC.placeholderText as any}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 12,
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  color: AC.label as any,
                  fontSize: 16,
                }}
              />
            </View>

            {/* Object Type */}
            <View style={{ marginBottom: 12 }}>
              <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500", marginBottom: 8 }}>
                Object Type
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {objectTypes.map(type => (
                  <Pressable
                    key={type.value}
                    onPress={() => setNewObservation(prev => ({ ...prev, type: type.value as any }))}
                    style={{
                      backgroundColor: newObservation.type === type.value ? AC.systemBlue as any : AC.systemBackground as any,
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 6,
                      marginRight: 8,
                      borderCurve: 'continuous',
                    }}
                  >
                    <Text style={{
                      color: newObservation.type === type.value ? 'white' : AC.label as any,
                      fontSize: 14,
                    }}>
                      {type.emoji} {type.label}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

            {/* Location */}
            <View style={{ marginBottom: 12 }}>
              <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500", marginBottom: 4 }}>
                Location
              </Text>
              <TextInput
                value={newObservation.location}
                onChangeText={(text) => setNewObservation(prev => ({ ...prev, location: text }))}
                placeholder="e.g., Backyard, Observatory, Dark sky site"
                placeholderTextColor={AC.placeholderText as any}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 12,
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  color: AC.label as any,
                  fontSize: 16,
                }}
              />
            </View>

            {/* Conditions */}
            <View style={{ marginBottom: 12 }}>
              <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500", marginBottom: 4 }}>
                Sky Conditions
              </Text>
              <TextInput
                value={newObservation.conditions}
                onChangeText={(text) => setNewObservation(prev => ({ ...prev, conditions: text }))}
                placeholder="e.g., Clear sky, Some clouds, Excellent seeing"
                placeholderTextColor={AC.placeholderText as any}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 12,
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  color: AC.label as any,
                  fontSize: 16,
                }}
              />
            </View>

            {/* Notes */}
            <View style={{ marginBottom: 16 }}>
              <Text style={{ color: AC.label as any, fontSize: 16, fontWeight: "500", marginBottom: 4 }}>
                Notes & Details
              </Text>
              <TextInput
                value={newObservation.notes}
                onChangeText={(text) => setNewObservation(prev => ({ ...prev, notes: text }))}
                placeholder="Describe what you observed..."
                placeholderTextColor={AC.placeholderText as any}
                multiline
                numberOfLines={4}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 12,
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  color: AC.label as any,
                  fontSize: 16,
                  height: 80,
                  textAlignVertical: 'top',
                }}
              />
            </View>

            {/* Buttons */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Pressable
                onPress={() => setShowAddForm(false)}
                style={{
                  backgroundColor: AC.systemGray as any,
                  padding: 12,
                  borderRadius: 8,
                  flex: 1,
                  alignItems: 'center',
                  borderCurve: 'continuous',
                }}
              >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={addObservation}
                style={{
                  backgroundColor: AC.systemBlue as any,
                  padding: 12,
                  borderRadius: 8,
                  flex: 1,
                  alignItems: 'center',
                  borderCurve: 'continuous',
                }}
              >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
                  Save
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Observations List */}
        <View
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            padding: 16,
            borderRadius: 12,
            borderCurve: 'continuous',
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "600", color: AC.label as any, marginBottom: 16 }}>
            🔭 Recent Observations ({observations.length})
          </Text>

          {observations.length > 0 ? (
            observations.map(observation => (
              <View
                key={observation.id}
                style={{
                  backgroundColor: AC.systemBackground as any,
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 12,
                  borderCurve: 'continuous',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Text style={{ fontSize: 20, marginRight: 8 }}>
                    {getTypeEmoji(observation.type)}
                  </Text>
                  <Text style={{ color: AC.label as any, fontSize: 18, fontWeight: "600", flex: 1 }}>
                    {observation.object}
                  </Text>
                  <Text style={{ color: AC.tertiaryLabel as any, fontSize: 14 }}>
                    {observation.date}
                  </Text>
                </View>

                {observation.notes && (
                  <Text style={{ color: AC.secondaryLabel as any, fontSize: 14, marginBottom: 8 }}>
                    {observation.notes}
                  </Text>
                )}

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {observation.location && (
                    <View style={{
                      backgroundColor: AC.tertiarySystemBackground as any,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 4,
                      borderCurve: 'continuous',
                    }}>
                      <Text style={{ color: AC.secondaryLabel as any, fontSize: 12 }}>
                        📍 {observation.location}
                      </Text>
                    </View>
                  )}
                  {observation.conditions && (
                    <View style={{
                      backgroundColor: AC.tertiarySystemBackground as any,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 4,
                      borderCurve: 'continuous',
                    }}>
                      <Text style={{ color: AC.secondaryLabel as any, fontSize: 12 }}>
                        🌤️ {observation.conditions}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            ))
          ) : (
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 16, textAlign: 'center', fontStyle: 'italic' }}>
              No observations yet. Start recording your celestial discoveries!
            </Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}