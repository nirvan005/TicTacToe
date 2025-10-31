import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Cell from '../components/Cell';
import Snackbar from 'react-native-snackbar';
import Sound from 'react-native-sound';

Sound.setCategory('Playback');

const win = new Sound('winner.wav', Sound.MAIN_BUNDLE, error => {
  if (error) {
    console.log('failed to load the sound', error);
  }
});

const draw = new Sound('draw.wav', Sound.MAIN_BUNDLE, error => {
  if (error) {
    console.log('failed to load the sound', error);
    return;
  }
});

const tap = new Sound('tap_sound.wav', Sound.MAIN_BUNDLE, error => {
  if (error) {
    console.log('failed to load the sound', error);
    return;
  }
});

const ids = [
  { id: 0 },
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
  { id: 7 },
  { id: 8 },
];
export default function App() {
  const [count, setCount] = useState(0);
  const [turn, setTurn] = useState(1);
  const [isOver, setIsOver] = useState(false);
  const [winner, setWinner] = useState(0);
  const [sel, setSel] = useState([0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const isWin = (sel: number[]) => {
    if (sel[0] !== 0 && sel[0] === sel[1] && sel[1] === sel[2]) {
      setIsOver(true);
      setWinner(sel[0]);
      tap.stop();
      win.play();
    } else if (sel[3] !== 0 && sel[3] === sel[4] && sel[4] === sel[5]) {
      setIsOver(true);
      setWinner(sel[3]);
      tap.stop();
      win.play();
    } else if (sel[6] !== 0 && sel[6] === sel[7] && sel[7] === sel[8]) {
      setIsOver(true);
      setWinner(sel[6]);
      tap.stop();
      win.play();
    } else if (sel[0] !== 0 && sel[0] === sel[3] && sel[3] === sel[6]) {
      setIsOver(true);
      setWinner(sel[0]);
      tap.stop();
      win.play();
    } else if (sel[1] !== 0 && sel[1] === sel[4] && sel[4] === sel[7]) {
      setIsOver(true);
      setWinner(sel[1]);
      tap.stop();
      win.play();
    } else if (sel[2] !== 0 && sel[2] === sel[5] && sel[5] === sel[8]) {
      setIsOver(true);
      setWinner(sel[2]);
      tap.stop();
      win.play();
    } else if (sel[0] !== 0 && sel[0] === sel[4] && sel[4] === sel[8]) {
      setIsOver(true);
      setWinner(sel[0]);
      tap.stop();
      win.play();
    } else if (sel[2] !== 0 && sel[2] === sel[4] && sel[4] === sel[6]) {
      setIsOver(true);
      setWinner(sel[2]);
      tap.stop();
      win.play();
    }
  };
  const handlePress = (item: any) => {
    Vibration.vibrate(50);
    tap.stop();
    tap.play();
    if (isOver) {
      Snackbar.show({
        text: `Game is over! Reset to play again.`,
        backgroundColor: '#f27979ff',
        textColor: '#000000',
      });
      return;
    }
    if (sel[item.id] !== 0) {
      Snackbar.show({
        text: `Cell already chosen!`,
        backgroundColor: '#f27979ff',
        textColor: '#000000',
      });
      return;
    }
    let newCount = count + 1;
    setCount(count + 1);
    if (newCount === 9 && winner === 0) {
      tap.stop();
      draw.play();
    }
    if (count === 9 && winner === 0) {
      setIsOver(true);
    }
    let newSel = [...sel];
    newSel[item.id] = turn;
    setSel(newSel);
    setTurn(turn === 1 ? 2 : 1);
    isWin(newSel);
  };

  const handleReset = () => {
    Vibration.vibrate(100);
    setSel([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    setTurn(1);
    setIsOver(false);
    setWinner(0);
    setCount(0);
    tap.stop();
    tap.play();
  };
  return (
    <>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <Text style={styles.title}>Tic Tac Toe</Text>
          <Text style={styles.turn}>
            {' '}
            {winner === 0
              ? count === 9
                ? 'Game Draw ! 😐'
                : `Player ${turn}'s Turn`
              : `Player ${winner} Won 🥳🥳`}{' '}
          </Text>
        </View>
        <View style={styles.gameContainer}>
          <FlatList
            numColumns={3}
            data={ids}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) => (
              <Pressable onPress={() => handlePress(item)}>
                <Cell sel={sel} item={item} />
              </Pressable>
            )}
          />
        </View>
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            onPress={() => {
              handleReset();
            }}
          >
            <Text style={styles.resetButton}> Reset Game </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#a4d8f8ff',
  },
  topContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
  },
  turn: {
    fontSize: 24,
    marginTop: 10,
    backgroundColor: '#f7b2d9ff',
    borderRadius: 16,
  },
  gameContainer: {
    marginTop: 50,
    height: 320,
  },
  bottomContainer: {
    marginTop: 50,
  },
  resetButton: {
    fontSize: 24,
    color: '#fff',
    backgroundColor: '#9b2c70',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 25,
    textAlign: 'center',
    fontWeight: 'bold',
    overflow: 'hidden',
  },
});

/**
 * put audio files (win.wav, draw.wav, tap_sound.wav) in android/app/src/main/res/raw folder
 * stop previous sound before playing new sound to avoid overlapping sounds
 * to stop sound use soundObject.stop();
 * take new variables for updates as js in async way may cause delays in playing sound
 */
