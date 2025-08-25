import React from 'react';
import { Image, Text } from 'react-native';

import { styles } from './Styles';

export function BatLogo() {
  return (
    <>
    <Text style={styles.title}>BAT PASS GENERATOR</Text>
        <Image
          source={require('../../../assets/bat-logo.png')}
          style={{
            resizeMode: 'contain',
            height: 180
        }}
        />
    </>
  );
}