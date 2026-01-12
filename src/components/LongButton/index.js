import {useColors} from '@/config';
import {Text, Pressable, Spinner} from 'native-base';
import React from 'react';

const LongButton = ({
  btnBg,
  btnTitle,
  btnPress,
  btnLoading,
  isDisabled,
  mt,
  colorsError,
  mb,
}) => {
  const colors = colorsError ? colorsError : useColors();

  return (
    <Pressable
      mb={mb ?? 0}
      mt={mt ?? 0}
      opacity={isDisabled ? 0.6 : 1}
      isDisabled={isDisabled}
      _pressed={{opacity: 0.8}}
      onPress={btnPress}
      alignItems={'center'}
      justifyContent={'center'}
      bg={btnBg ? btnBg : colors?.main_btn_bg}
      py={3}
      borderRadius={'3xl'}
      flexDirection={'row'}>
      <Text
        fontFamily={'body'}
        fontWeight={'600'}
        fontSize={16}
        color={colors?.main_btn_txt}>
        {btnTitle}
      </Text>
      {btnLoading && <Spinner ml={2} color={colors?.main_btn_txt} />}
    </Pressable>
  );
};

export default LongButton;
