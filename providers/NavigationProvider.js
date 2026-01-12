import React, {useEffect} from 'react';
import App from '../App';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {useColors} from '@/config';
import {useDispatch, useSelector} from 'react-redux';
import {setLanguage, setWH, setWW} from '@/redux';
import {Dimensions} from 'react-native';
import I18n from 'react-native-i18n';

const NavigationProvider = () => {
  const dispatch = useDispatch();
  const colors = useColors();
  const language = useSelector(state => state.config.language);

  const navTheme = {
    ...DefaultTheme,
    colors: {
      background: colors?.app_bg,
    },
  };

  if (language == null) {
    const deviceLocale = I18n.currentLocale();
    dispatch(setLanguage(deviceLocale));
    //tr-TR
  }

  useEffect(() => {
    dispatch(setWW(Dimensions.get('screen').width));
    dispatch(setWH(Dimensions.get('screen').height));
  }, []);

  return (
    <NavigationContainer theme={navTheme}>
      <App />
    </NavigationContainer>
  );
};

export default NavigationProvider;
