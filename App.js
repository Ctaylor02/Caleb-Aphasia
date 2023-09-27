import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View, Alert, TouchableOpacity, Image} from 'react-native';
import TitleScreen from './TItleScreen';
import { useState } from 'react';

export default function App() {
  const [showTitleScreen, setShowTitleScreen] = useState(true);

  return (
    <View style={viewStyles.container}>
      {showTitleScreen ? (
        <TitleScreen />
      ) : (
        /* Render other screens here based on navigation */
        <View>
          {/* Example content for another screen */}
        </View>
      )}
    </View>
  );
}

const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#235880',
    alignItems: 'center',
  },
  // ... other styles from your viewStyles
});
