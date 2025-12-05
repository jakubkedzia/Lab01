import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  Button,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const hungryImage = { uri: 'https://reactnative.dev/docs/assets/p_cat2.png' };
const fedImage = { uri: 'https://reactnative.dev/docs/assets/p_cat1.png' };

type CatProps = {
  name: string;
  age: number;
};

// ===== KOMPONENT KOTA =====
function Cat({ name, age }: CatProps) {
  const [isFed, setIsFed] = useState(false);      // czy kot jest nakarmiony
  const [petCount, setPetCount] = useState(0);    // liczba głaskań

  const handleFeed = () => {
    setIsFed(true);
  };

  const handlePet = () => {
    setPetCount((prev) => prev + 1);
  };

  return (
    <ScrollView>
    <View style={styles.catContainer}>
      <Text style={styles.catIntro}>
        Witam, jestem twoim kotem {name}, wiek: {age} lata
      </Text>


      <Image
        source={isFed ? fedImage : hungryImage}
        style={styles.catImage}
        resizeMode="contain"
      />

      <Text style={styles.catStatus}>
        Aktualnie jestem {isFed ? 'najedzony' : 'głodny'}
      </Text>
      <Text style={styles.catStatus}>Głaskany: {petCount} razy</Text>

      <View style={styles.buttonsColumn}>
        <View style={styles.buttonWrapper}>
          <Button title="GŁASKAJ" onPress={handlePet} color="#007bff" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title={isFed ? 'DZIĘKI!' : 'NAKARM MNIE'}
            onPress={handleFeed}
            disabled={isFed}
            color={isFed ? '#999999' : '#007bff'}
          />
        </View>
      </View>
    </View>
    </ScrollView>
  );
}

// ===== GŁÓWNY EKRAN APLIKACJI =====
export default function Index() {
  const [text, setText] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="auto" />

      {/* Nagłówek jak na screenie */}
      <Text style={styles.header}>Aplikacja do pielęgnacji kotów</Text>

      {/* 2.1 – pole tekstowe + tekst zmieniany automatycznie */}
      <View style={styles.inputSection}>
        <TextInput
          style={styles.textInput}
          placeholder="Możesz wpisać tekst"
          value={text}
          onChangeText={setText}
        />
        <Text style={styles.liveText}>
          {text.length > 0
            ? `Wpisałeś: ${text}`
            : 'Tutaj wyświetla się wpisany tekst'}
        </Text>
      </View>

      {/* 2.2 + 2.3 – trzy niezależne koty */}
      <Cat name="Mruczek 1" age={2} />
      <Cat name="Mruczek 2" age={3} />
      <Cat name="Mruczek 3" age={4} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingHorizontal: 12,
    paddingBottom: 24,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputSection: {
    marginBottom: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#ffffff',
  },
  liveText: {
    marginTop: 8,
    fontStyle: 'italic',
  },
  catContainer: {
    marginBottom: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  catIntro: {
    marginBottom: 8,
  },
  catImage: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 8,
  },
  catStatus: {
    marginBottom: 2,
  },
  buttonsColumn: {
    marginTop: 8,
  },
  buttonWrapper: {
    marginBottom: 6,
  },
});
