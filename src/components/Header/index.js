import {BackIcon, CategoryIcon} from '@/assets';
import {useColors, useLanguage} from '@/config';
import {removeCategory} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {View, Text, HStack, Pressable} from 'native-base';
import React from 'react';
import {Alert} from 'react-native';
import {useSelector} from 'react-redux';

const CustomHeader = ({headerType, screenName, categoryBg}) => {
  const userId = useSelector(state => state.user.userId);
  const category_id = useSelector(state => state.app.categoryId);
  const navigation = useNavigation();
  const colors = useColors();
  const lang = useLanguage();

  function handleBackScreen() {
    navigation.pop();
  }

  function handleDeleteCategory(category_id) {
    Alert.alert(lang.delete_category_alert, '', [
      {
        text: lang?.cancel,
      },
      {
        text: lang?.ok,
        onPress: () => {
          removeCategory(userId, category_id);
          navigation.pop();
        },
      },
    ]);
  }

  const RenderHeader = () => {
    if (headerType == 'back') {
      return (
        <HStack h={60}>
          <HStack w={'5/6'} alignItems={'center'}>
            <View w={'1/6'} alignItems={'center'} justifyContent={'center'}>
              <Pressable onPress={handleBackScreen} _pressed={{opacity: 0.8}}>
                <BackIcon size={30} color={colors?.app_txt} />
              </Pressable>
            </View>
            <View w={'4/6'}>
              <Text color={colors?.app_txt} fontSize={22} fontWeight={600}>
                {screenName}
              </Text>
            </View>
          </HStack>
          <View w={'1/6'}></View>
        </HStack>
      );
    } else if (headerType == 'title') {
      return (
        <HStack h={60} alignItems={'center'}>
          <View pl={6} w={'5/6'}>
            <Text color={colors?.app_txt} fontSize={22} fontWeight={600}>
              {screenName}
            </Text>
          </View>
          <View w={'1/6'}></View>
        </HStack>
      );
    } else if (headerType == 'category') {
      return (
        <HStack h={60} alignItems={'center'} justifyContent={'space-between'}>
          <HStack w={'5/6'} alignItems={'center'}>
            <View w={'1/6'} alignItems={'center'} justifyContent={'center'}>
              <Pressable onPress={handleBackScreen} _pressed={{opacity: 0.8}}>
                <BackIcon size={30} color={colors?.app_txt} />
              </Pressable>
            </View>
            <View w={'4/6'}>
              <Text color={colors?.app_txt} fontSize={22} fontWeight={600}>
                {screenName}
              </Text>
            </View>
          </HStack>
          <View w={'1/6'} alignItems={'center'}>
            <Pressable
              ml={2}
              _pressed={{opacity: 0.8}}
              onPress={() => handleDeleteCategory(category_id)}>
              <CategoryIcon
                iconName={'delete-circle'}
                color={colors?.app_txt}
                size={30}
              />
            </Pressable>
          </View>
        </HStack>
      );
    }
  };

  return (
    <View
      bg={categoryBg ? categoryBg : colors?.app_bg}
      h={60}
      alignItems="center"
      justifyContent="space-between"
      borderBottomWidth={0.3}
      borderBottomColor={colors?.inactive_btn_bg}>
      {RenderHeader()}
    </View>
  );
};

export default CustomHeader;
