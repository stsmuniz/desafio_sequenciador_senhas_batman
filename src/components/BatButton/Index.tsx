import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';

import { styles } from './Styles';
import { BatTextInput } from '../BatTextInput/Index';
import generatePassword from '../../services/PasswordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
  const [pass, setPass] = useState('');

  function handleGenerateButton() {
    setPass(generatePassword());
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <BatTextInput pass={pass} />
      <Pressable style={styles.button} onPress={handleGenerateButton}>
        <Text style={styles.text}>GENERATE</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={handleCopyButton}>
        <Text style={styles.text}>⚡ Copy</Text>
      </Pressable>
    </>
  );
}