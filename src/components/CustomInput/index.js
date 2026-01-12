import {useColors} from '@/config';
import {Text, VStack, Input} from 'native-base';
import React from 'react';
import {Dimensions, TextInput} from 'react-native';

const CustomInput = ({
  inputTitle,
  inputRef,
  autoCapitalize,
  value,
  setInput,
  isPhoneInput,
  returnKeyType,
  textContentType,
  secureTextEntry,
  onSubmitEditing,
  keyboardType,
  maxLength,
  mt,
  multiline,
  inputWidth,
  colorsError,
  placeholder,
}) => {
  const colors = colorsError ? colorsError : useColors();

  function handleInput(txt) {
    if (isPhoneInput && txt?.startsWith('0') && txt?.length > 1) {
      setInput(txt.substring(1));
    } else {
      setInput(txt);
    }
  }

  return (
    <VStack
      mt={mt}
      borderBottomWidth={1}
      borderBottomColor={colors?.app_border}>
      <Text
        fontFamily={'body'}
        fontWeight={600}
        fontSize={18}
        color={colors?.app_txt}>
        {inputTitle}
      </Text>
      <TextInput
        //////////////UI DESIGN//////////////
        style={{
          fontSize: 14,
          paddingHorizontal: 0,
          width: inputWidth || Dimensions.get('screen') - 80,
          fontWeight: 400,
          borderWidth: 0,
          color: colors?.app_txt,
          fontFamily: 'Poppins-Regular',
        }}
        ////////////////RULES////////////////
        autoComplete="off"
        autoCorrect={false}
        ////////////////PROPS////////////////
        ref={inputRef}
        defaultValue={value}
        onChangeText={txt => handleInput(txt)}
        returnKeyType={returnKeyType}
        textContentType={textContentType}
        secureTextEntry={secureTextEntry}
        onSubmitEditing={onSubmitEditing}
        keyboardType={keyboardType}
        maxLength={maxLength}
        multiline={multiline}
        placeholder={placeholder}
        autoCapitalize={autoCapitalize || 'none'}
      />
    </VStack>
  );
};

export default CustomInput;
