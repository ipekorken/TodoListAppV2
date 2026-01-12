import React, {useEffect} from 'react';
import {NativeBaseProvider} from 'native-base';
import {LogBox} from 'react-native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import store, {persistor} from '../src/redux/store';
import NavigationProvider from './NavigationProvider';
import {theme} from '@/config';
import {SafeAreaProvider} from 'react-native-safe-area-context';

const AppProvider = () => {
  useEffect(() => {
    LogBox.ignoreAllLogs();
  }, []);

  return (
    <NativeBaseProvider theme={theme}>
      <SafeAreaProvider>
        <Provider store={store}>
          <PersistGate persistor={persistor}>
            <NavigationProvider />
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </NativeBaseProvider>
  );
};

export default AppProvider;
