import { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

type Tip = {
  pt: string;
  en: string;
};

const tips: Tip[] = [
  {
    pt: 'Organize sua mesa no final do dia. Seu eu do futuro vai agradecer.',
    en: 'Organize your desk at the end of the day. Your future self will thank you.',
  },
  {
    pt: 'Beba um copo de água assim que acordar.',
    en: 'Drink a glass of water as soon as you wake up.',
  },
  {
    pt: 'Antes de comprar algo por impulso, espere 24 horas.',
    en: 'Before buying something on impulse, wait 24 hours.',
  },
  {
    pt: 'Faça pequenas pausas durante seus estudos.',
    en: 'Take short breaks during your study time.',
  },
  {
    pt: 'Anote três prioridades para o seu dia.',
    en: 'Write down three priorities for your day.',
  },
];

export default function App() {
  const [tip, setTip] = useState<Tip>({ pt: '', en: '' });

  const showRandomTip = () => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  };

  useEffect(() => {
    showRandomTip();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EEF4FF" />

      <View style={styles.content}>
        <Text style={styles.title}>Gerador de Dicas</Text>

        <View style={styles.cardWrapper}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>💡</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.tipText}>
              {tip.pt}
              {'\n\n'}
              <Text style={styles.translationText}>({tip.en})</Text>
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={showRandomTip}>
          <Text style={styles.buttonText}>Nova dica</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF4FF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2D3D',
    textAlign: 'center',
    marginBottom: 28,
  },
  cardWrapper: {
    marginBottom: 28,
    position: 'relative',
  },
  iconCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#F6F0D9',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    position: 'absolute',
    top: -20,
    zIndex: 2,
  },
  icon: {
    fontSize: 30,
  },
  card: {
    backgroundColor: '#FFFDF9',
    borderRadius: 24,
    minHeight: 220,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 28,
  },
  tipText: {
    textAlign: 'center',
    color: '#33475B',
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 26,
  },
  translationText: {
    fontSize: 15,
    color: '#4F6477',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#3F7AE8',
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});