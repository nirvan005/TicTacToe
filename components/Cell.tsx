import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
export default function Cell({ sel, item }: { sel: any; item: any }) {
  console.log(item.id);
  return (
    <View
      style={[
        styles.cell,
        sel[item.id] !== 0
          ? sel[item.id] === 1
            ? { backgroundColor: '#a7f4acff' }
            : { backgroundColor: '#f8af9dff' }
          : { backgroundColor: '#eeeaeaff' },
      ]}
    >
      {sel[item.id] === 1 && (
        <Icon name="circle-thin" size={38} color="#47c806ff" />
      )}
      {sel[item.id] === 2 && <Icon name="times" size={38} color="#be0202ff" />}
      {sel[item.id] === 0 && <Icon name="pencil" size={38} color="#000000ff" />}
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    backgroundColor: '#f4e7e7ff',
    height: 100,
    width: 100,
    justifyContent: 'center',
    margin: 2,
    borderRadius: 8,
  },
  cellTxt: {
    fontSize: 32,
  },
});
/**
 * apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
 * add above line in android/app/build.gradle to load fonts for react-native-vector-icons
 *
 */
