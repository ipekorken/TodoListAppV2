import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const BackIcon = ({size, color}) => {
  return (
    <Icon
      name="arrow-left-drop-circle"
      size={size || 20}
      color={color || '#ffffff'}
    />
  );
};

export default BackIcon;
