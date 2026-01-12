import {useColors, useLanguage} from '@/config';
import {setOpenTodoPremiumAlert} from '@/redux';
import {useNavigation} from '@react-navigation/native';
import {Text, Modal, VStack} from 'native-base';
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import LongButton from '../LongButton';

const TodoPremiumAlert = () => {
  const dispatch = useDispatch();
  const colors = useColors();
  const lang = useLanguage();
  const navigation = useNavigation();
  const wh = useSelector(state => state.app.wh);
  const ww = useSelector(state => state.app.ww);
  const userId = useSelector(state => state.user.userId);
  const userInfo = useSelector(state => state.user.userInfo);
  const openTodoPremiumAlert = useSelector(
    state => state.app.openTodoPremiumAlert,
  );

  function closeAlert() {
    dispatch(setOpenTodoPremiumAlert(false));
  }

  function handleBuy() {
    dispatch(setOpenTodoPremiumAlert(false));
    navigation.navigate('SubscriptionOffers');
  }

  return (
    <Modal isOpen={openTodoPremiumAlert} onClose={closeAlert}>
      <VStack p={6} bg={colors?.app_bg} w={ww * 0.8} borderRadius={ww * 0.1}>
        <Text
          textAlign={'center'}
          fontFamily={'body'}
          fontWeight={600}
          fontSize={18}
          color={colors?.app_txt}>
          {lang?.todo_premium_alert}
        </Text>
        <LongButton
          mt={6}
          colorsError={colors}
          btnBg={colors?.main_btn_bg}
          btnTitle={lang?.buy}
          btnPress={handleBuy}
        />
        <LongButton
          mt={2}
          colorsError={colors}
          btnBg={colors?.inactive_btn_bg}
          btnTitle={lang?.cancel}
          btnPress={closeAlert}
        />
      </VStack>
    </Modal>
  );
};

export default TodoPremiumAlert;
