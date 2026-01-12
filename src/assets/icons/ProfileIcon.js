import Svg, {Rect, Path} from 'react-native-svg';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ProfileIcon = ({size, color}) => {
  return (
    <Icon name="account-circle" size={size || 20} color={color || '#ffffff'} />
  );
};

export default ProfileIcon;
