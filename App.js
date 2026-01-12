import React, {useEffect} from 'react';
import SplashScreen from 'react-native-splash-screen';
import {useSelector} from 'react-redux';
import {SubsciptionOffers} from '@/screens';
import {AuthStack, BottomStack} from '@/navigation';

const App = () => {
  const token = useSelector(state => state.user.token);

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return token ? <BottomStack /> : <AuthStack />;
};

export default App;
