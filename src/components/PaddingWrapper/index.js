import {View} from 'native-base';
import React from 'react';

const PaddingWrapper = ({children}) => {
  return (
    <View flex={1} px={6} pt={6}>
      {children}
    </View>
  );
};

export default PaddingWrapper;
