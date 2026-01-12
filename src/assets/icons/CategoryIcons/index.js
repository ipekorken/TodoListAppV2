import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export const CategoryIcon = ({size, color, iconName}) => {
  return <Icon name={iconName} size={size || 20} color={color || '#ffffff'} />;
};
