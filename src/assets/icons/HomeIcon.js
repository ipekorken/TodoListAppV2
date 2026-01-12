import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeIcon = ({size, color}) => {
  return (
    <Icon name="home-circle" size={size || 20} color={color || '#ffffff'} />
  );
};

export default HomeIcon;
