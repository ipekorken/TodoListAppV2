import {useColors} from '@/config';
import {View, StatusBar} from 'native-base';
import React from 'react';
import {Platform} from 'react-native';
import CustomHeader from '../Header';
import CreateCategory from '../CreateCategory';
import CreateTodo from '../CreateTodo';
import CategoryPremiumAlert from '../CategoryPremiumAlert';
import TodoPremiumAlert from '../TodoPremiumAlert';
import {useSelector} from 'react-redux';
import ColorPalette from '../ColorPalette';

const Wrapper = ({
  children,
  isCalendarBanner,
  isHeader,
  headerType,
  screenName,
  categoryBg,
}) => {
  const colors = useColors();
  const darkMode = useSelector(state => state.config.darkMode);

  return (
    <>
      <StatusBar
        backgroundColor={
          isCalendarBanner
            ? colors?.app_border
            : categoryBg
            ? categoryBg
            : colors?.app_bg
        }
        barStyle={darkMode ? 'light-content' : 'dark-content'}
      />
      <View
        h={Platform.OS == 'ios' ? 60 : 0}
        bg={
          isCalendarBanner
            ? colors?.app_border
            : categoryBg
            ? categoryBg
            : colors?.app_bg
        }></View>
      <View flex={1} bg={colors?.app_bg}>
        {isHeader && (
          <CustomHeader
            categoryBg={categoryBg}
            headerType={headerType}
            screenName={screenName}
          />
        )}
        {children}
      </View>
      <CreateCategory />
      <CreateTodo />
      <CategoryPremiumAlert />
      <TodoPremiumAlert />
      <ColorPalette />
    </>
  );
};

export default Wrapper;
