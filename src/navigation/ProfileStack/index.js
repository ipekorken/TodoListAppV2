import React from 'react';
import {AdminScreen, ProfileScreen, SubscriptionOffers} from '@/screens';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ProfileScreen"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="AdminScreen" component={AdminScreen} />
      <Stack.Screen name="SubscriptionOffers" component={SubscriptionOffers} />
    </Stack.Navigator>
  );
};

export default ProfileStack;
