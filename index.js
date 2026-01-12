import {AppRegistry, BackHandler} from 'react-native';
import {name as appName} from './app.json';
import 'react-native-gesture-handler';
import AppProvider from './providers/AppProvider';

if (!BackHandler.removeEventListener) {
  BackHandler.removeEventListener = () => null;
}

AppRegistry.registerComponent(appName, () => AppProvider);
