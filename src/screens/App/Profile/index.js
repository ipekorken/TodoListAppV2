import {CategoryIcon, NonePremiumIcon, PremiumIcon} from '@/assets';
import {LongButton, PaddingWrapper, Wrapper} from '@/components';
import {useColors, useLanguage} from '@/config';
import {
  setDarkMode,
  setLanguage,
  setToken,
  setUserId,
  setUserInfo,
} from '@/redux';
import {getUserInfo, removeAccount} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {HStack, Pressable, ScrollView, Text, VStack, View} from 'native-base';
import React, {useEffect} from 'react';
import {Alert} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const lang = useLanguage();
  const colors = useColors();
  const dispatch = useDispatch();
  const userId = useSelector(state => state.user.userId);
  const userInfo = useSelector(state => state.user.userInfo);
  const darkMode = useSelector(state => state.config.darkMode);
  const language = useSelector(state => state.config.language);

  function goAdminScreen() {
    navigation.navigate('AdminScreen');
  }

  function onLogout() {
    dispatch(setToken(null));
    dispatch(setUserId(null));
    dispatch(setUserInfo(null));
  }

  useEffect(() => {
    getUserInfo(userId);
  }, []);

  return (
    <Wrapper>
      <PaddingWrapper>
        <VStack flex={1} justifyContent={'space-between'}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <HStack
              shadow={2}
              borderRadius={'3xl'}
              p={6}
              bg={colors?.app_border}
              alignItems={'center'}>
              <VStack alignItems={'center'}>
                <View
                  borderWidth={1}
                  borderColor={
                    userInfo?.isAdmin ||
                    userInfo?.isMonthlySubscription ||
                    userInfo?.isAnnualSubscription
                      ? 'orange.500'
                      : colors?.inactive_btn_bg
                  }
                  borderRadius={'xl'}
                  p={2}>
                  {userInfo?.isAdmin ||
                  userInfo?.isMonthlySubscription ||
                  userInfo?.isAnnualSubscription ? (
                    <PremiumIcon size={40} />
                  ) : (
                    <NonePremiumIcon size={40} />
                  )}
                </View>
                <Text
                  mt={1}
                  fontFamily={'body'}
                  fontWeight={'400'}
                  fontSize={10}
                  color={
                    userInfo?.isAdmin ||
                    userInfo?.isMonthlySubscription ||
                    userInfo?.isAnnualSubscription
                      ? 'orange.500'
                      : colors?.app_txt
                  }>
                  {userInfo?.isAdmin ||
                  userInfo?.isMonthlySubscription ||
                  userInfo?.isAnnualSubscription
                    ? `${lang?.premium}`
                    : `${lang?.standard}`}
                </Text>
                <Text
                  fontFamily={'body'}
                  fontWeight={'400'}
                  fontSize={10}
                  color={
                    userInfo?.isAdmin ||
                    userInfo?.isMonthlySubscription ||
                    userInfo?.isAnnualSubscription
                      ? 'orange.500'
                      : colors?.app_txt
                  }>
                  {lang?.member}
                </Text>
              </VStack>

              <VStack ml={4} maxW={56}>
                <Text
                  fontFamily={'body'}
                  fontWeight={'800'}
                  fontSize={16}
                  color={colors?.app_txt}>
                  {lang?.email}:
                </Text>
                <Text
                  fontFamily={'body'}
                  fontWeight={'600'}
                  fontSize={16}
                  color={colors?.app_txt}>
                  {userInfo?.email}
                </Text>
              </VStack>
            </HStack>
            <VStack
              mb={3}
              mt={6}
              shadow={2}
              borderRadius={'3xl'}
              p={6}
              bg={colors?.app_border}>
              <Text
                fontFamily={'body'}
                fontWeight={'800'}
                fontSize={20}
                color={colors?.app_txt}>
                {lang?.account_settings}
              </Text>
              <HStack
                mt={6}
                alignItems={'center'}
                justifyContent={'space-between'}>
                <Text
                  fontFamily={'body'}
                  fontWeight={'600'}
                  fontSize={18}
                  color={colors?.app_txt}>
                  {lang?.dark_mode}
                </Text>
                <Pressable
                  onPress={() => dispatch(setDarkMode(!darkMode))}
                  borderWidth={0.5}
                  borderColor={colors?.app_border}
                  borderRadius={'xl'}
                  p={3}
                  bg={colors?.app_bg}
                  _pressed={{opacity: 0.8}}>
                  <CategoryIcon
                    color={colors?.app_txt}
                    iconName={
                      darkMode ? 'white-balance-sunny' : 'moon-waning-crescent'
                    }
                  />
                </Pressable>
              </HStack>
              <HStack
                mt={4}
                alignItems={'center'}
                justifyContent={'space-between'}>
                <Text
                  fontFamily={'body'}
                  fontWeight={'600'}
                  fontSize={18}
                  color={colors?.app_txt}>
                  {lang?.language_options}
                </Text>
                <Pressable
                  onPress={() =>
                    dispatch(
                      setLanguage(
                        language?.startsWith('tr') ? 'en-EN' : 'tr-TR',
                      ),
                    )
                  }
                  borderWidth={0.5}
                  borderColor={colors?.app_border}
                  borderRadius={'xl'}
                  p={3}
                  bg={colors?.app_bg}
                  _pressed={{opacity: 0.8}}>
                  <Text
                    fontFamily={'body'}
                    fontWeight={'600'}
                    fontSize={18}
                    color={colors?.app_txt}>
                    {language?.startsWith('tr') ? 'EN' : 'TR'}
                  </Text>
                </Pressable>
              </HStack>
              <HStack
                mt={4}
                alignItems={'center'}
                justifyContent={'space-between'}>
                <Text
                  fontFamily={'body'}
                  fontWeight={'600'}
                  fontSize={18}
                  color={colors?.app_txt}>
                  {lang?.delete_account}
                </Text>
                <Pressable
                  onPress={() =>
                    Alert.alert(lang?.delete_account_alert, '', [
                      {
                        text: lang?.cancel,
                      },
                      {
                        text: lang?.ok,
                        onPress: () => {
                          removeAccount(userId);
                        },
                      },
                    ])
                  }
                  borderWidth={0.5}
                  borderColor={colors?.app_border}
                  borderRadius={'xl'}
                  p={2}
                  bg={colors?.app_bg}
                  _pressed={{opacity: 0.8}}>
                  <CategoryIcon
                    size={30}
                    color={colors?.app_txt}
                    iconName="delete-circle"
                  />
                </Pressable>
              </HStack>
            </VStack>
          </ScrollView>
          <VStack mt={3}>
            {userInfo?.isAdmin && (
              <LongButton
                mb={3}
                btnPress={goAdminScreen}
                btnTitle={lang?.admin_panel}
              />
            )}
            <LongButton mb={6} btnPress={onLogout} btnTitle={lang?.sign_out} />
          </VStack>
        </VStack>
      </PaddingWrapper>
    </Wrapper>
  );
};

export default ProfileScreen;
