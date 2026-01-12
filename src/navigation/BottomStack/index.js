import React, {useEffect} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import ProfileStack from '../ProfileStack';
import HomeStack from '../HomeStack';
import {useColors} from '@/config';
import {HomeIcon, ProfileIcon} from '@/assets';
import {Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const BottomTab = createBottomTabNavigator();

export default function BottomStack() {
  const navigation = useNavigation();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    navigation.navigate('HomeStack', {screen: 'HomeScreen'});
  }, []);

  return (
    <BottomTab.Navigator
      initialRouteName="HomeStack"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors?.main_btn_bg,
        tabBarInactiveTintColor: colors?.inactive_btn_bg,
        tabBarStyle: {
          borderTopWidth: 0.3,
          borderTopColor: colors?.inactive_btn_bg,
          backgroundColor: colors?.app_bg,
          justifyContent: 'center',
          alignItems: 'center',
          height: insets?.bottom + 60,
          paddingTop: (insets?.bottom + 60 - 30) / 3,
        },
      }}>
      <BottomTab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarItemStyle: {
            borderRightWidth: 0.3,
            borderRightColor: colors?.inactive_btn_bg,
          },
          tabBarShowLabel: false,
          tabBarIcon: ({color}) => {
            return <HomeIcon color={color} size={30} />;
          },
        }}
        listeners={({navigation}) => ({
          tabPress: () => {
            navigation.navigate('HomeStack', {screen: 'HomeScreen'});
          },
        })}
      />
      <BottomTab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={{
          tabBarShowLabel: false,
          tabBarIcon: ({color}) => {
            return <ProfileIcon color={color} size={30} />;
          },
        }}
        listeners={({navigation}) => ({
          tabPress: () => {
            navigation.navigate('ProfileStack', {screen: 'ProfileScreen'});
          },
        })}
      />
    </BottomTab.Navigator>
  );
}
