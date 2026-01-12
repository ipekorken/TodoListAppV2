import React from 'react';
import {CategoryDetailScreen, HomeScreen, SubscriptionOffers} from '@/screens';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen
        name="CategoryDetailScreen"
        component={CategoryDetailScreen}
      />
      <Stack.Screen name="SubscriptionOffers" component={SubscriptionOffers} />
    </Stack.Navigator>
  );
};

export default HomeStack;
