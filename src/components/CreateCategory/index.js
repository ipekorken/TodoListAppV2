import {useColors, useLanguage} from '@/config';
import {
  setOpenCategoryFab,
  setOpenCategoryPremiumAlert,
  setOpenColorPalette,
} from '@/redux';
import {
  Text,
  Modal,
  VStack,
  ScrollView,
  Pressable,
  HStack,
  Image,
} from 'native-base';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import CustomInput from '../CustomInput';
import {CategoryIcon} from '@/assets';
import LongButton from '../LongButton';
import {addCategory, addSubInfoToUser, db, getUserInfo} from '@/utils';
import {onValue, ref} from 'firebase/database';
import moment from 'moment';
import * as RNIap from 'react-native-iap';
import {Platform} from 'react-native';

const CreateCategory = () => {
  const dispatch = useDispatch();
  const colors = useColors();
  const lang = useLanguage();
  const openCategoryFab = useSelector(state => state.app.openCategoryFab);
  const userId = useSelector(state => state.user.userId);
  const userInfo = useSelector(state => state.user.userInfo);
  const ww = useSelector(state => state.app.ww);

  const [catIcons, setCatIcons] = useState([]);
  const [catColors, setCatColors] = useState([]);
  const [userCatColors, setUserCatColors] = useState([]);
  const [allCatColors, setAllCatColors] = useState([]);

  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState('');
  const [color, setColor] = useState('');
  const [userCategories, setUserCategories] = useState([]);

  function clearInputs() {
    setColor('');
    setIcon('');
    setTitle('');
  }

  function getUserCategories() {
    onValue(ref(db, 'users/' + userId + '/categories/'), snapshot => {
      const data = snapshot.val();
      if (data) {
        const categories = Object.values(data);
        const categoriesArr = categories?.map(i => {
          return i;
        });
        setUserCategories(categoriesArr);
      }
    });
  }

  function getCategoryIcons() {
    onValue(ref(db, 'category_icons/'), snapshot => {
      const data = snapshot.val();
      if (data) {
        const icons = Object.values(data);
        const iconsArr = icons?.map(i => {
          return i;
        });
        setCatIcons(iconsArr);
      }
    });
  }

  function getCategoryColors() {
    onValue(ref(db, 'category_colors/'), snapshot => {
      const data = snapshot.val();
      if (data) {
        const colors = Object.values(data);
        const colorsArr = colors?.map(i => {
          return i;
        });
        setCatColors(colorsArr);
        setAllCatColors([...allCatColors, ...colorsArr]);
      }
    });

    onValue(ref(db, 'users/' + userId + '/user_category_colors/'), snapshot => {
      const data = snapshot.val();
      if (data) {
        const colors2 = Object.values(data);
        const colorsArr2 = colors2?.map(i => {
          return i;
        });
        setUserCatColors(colorsArr2);
        setAllCatColors([...allCatColors, ...colorsArr2]);
      }
    });
  }

  const checkSubscription = async () => {
    if (Platform.OS == 'android') {
      try {
        const purchases = await RNIap.getAvailablePurchases();
        const hasActiveSubscription = purchases.some(
          purchase =>
            purchase.productId === 'com.tigonproject.todolistapp.annual' ||
            'com.tigonproject.todolistapp.monthly',
        );
        if (!hasActiveSubscription) {
          addSubInfoToUser(userId, false, false, null, null);
        }
        getUserInfo(userId);
      } catch (err) {
        console.warn('Error checking subscription:', err);
      }
    }
  };

  useEffect(() => {
    getCategoryIcons();
    getCategoryColors();
    getUserCategories();
    getUserInfo(userId);
    checkSubscription();
  }, []);

  function closeFab() {
    dispatch(setOpenCategoryFab(false));
    clearInputs();
  }

  function handleSelectColor(i) {
    setColor(i);
  }

  function handleSelectIcon(i) {
    setIcon(i);
  }

  function handleAddCategory() {
    if (title !== '' && icon !== '' && color !== '') {
      let data = {
        category_name: title,
        category_icon: icon,
        category_color: color,
      };
      if (
        userInfo?.isAdmin ||
        userInfo?.isMonthlySubscription ||
        userInfo?.isAnnualSubscription
      ) {
        console.log('first');
        addCategory(data, userId);
        dispatch(setOpenCategoryFab(false));
        clearInputs();
      } else {
        // if (userCategories?.length >= 3) {
        //   //pre
        //   dispatch(setOpenCategoryFab(false));
        //   clearInputs();
        //   dispatch(setOpenCategoryPremiumAlert(true));
        // } else {

        addCategory(data, userId);
        dispatch(setOpenCategoryFab(false));
        clearInputs();
        // }
      }

      //abonelik onaylanınca yorum satırını açıp aşağıdaki kodu sileceğiz.
      // addCategory(data, userId);
      // dispatch(setOpenCategoryFab(false));
      // clearInputs();
    }
  }

  return (
    <Modal isOpen={openCategoryFab} onClose={closeFab}>
      <VStack p={6} bg={colors?.app_bg} w={ww * 0.8} borderRadius={ww * 0.1}>
        <CustomInput
          colorsError={colors}
          mt={6}
          inputTitle={lang?.category_name}
          value={title}
          setInput={setTitle}
          isPhoneInput={false}
          returnKeyType="done"
          autoCapitalize={'words'}
        />
        <Text
          mt={4}
          fontFamily={'body'}
          fontWeight={600}
          fontSize={18}
          color={colors?.app_txt}>
          {lang?.category_icon}
        </Text>
        <ScrollView
          maxH={10}
          contentContainerStyle={{alignItems: 'center'}}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          mt={3}
          horizontal>
          {catIcons?.map((i, k) => {
            return (
              <Pressable
                onPress={() => handleSelectIcon(i)}
                _pressed={{opacity: 0.8}}
                borderRadius={'sm'}
                mr={2}
                key={i?.id}>
                <CategoryIcon
                  iconName={i?.iconName}
                  color={
                    icon?.id == i?.id ? colors?.main_btn_bg : colors?.app_txt
                  }
                  size={30}
                />
              </Pressable>
            );
          })}
        </ScrollView>
        <Text
          mt={4}
          fontFamily={'body'}
          fontWeight={'600'}
          fontSize={18}
          color={colors?.app_txt}>
          {lang?.category_color}
        </Text>
        <HStack alignItems={'center'}>
          {/* <Pressable
            mt={3}
            borderWidth={2}
            borderColor={'transparent'}
            onPress={() => {
              dispatch(setOpenColorPalette(true));
            }}
            _pressed={{opacity: 0.8}}
            borderRadius={'sm'}
            mr={2}>
            <Image
              w={10}
              h={10}
              borderRadius={'sm'}
              alt="palette"
              source={require('../../assets/images/paletteImg.png')}
            />
          </Pressable> */}
          <ScrollView
            maxH={12}
            contentContainerStyle={{alignItems: 'center'}}
            bounces={false}
            showsHorizontalScrollIndicator={false}
            mt={3}
            horizontal>
            {catColors
              ?.sort(
                (a, b) => moment(a?.color_add_date) - moment(b?.color_add_date),
              )
              .map((i, k) => {
                return (
                  <Pressable
                    borderWidth={2}
                    borderColor={
                      color?.id == i?.id ? colors?.main_btn_bg : 'transparent'
                    }
                    onPress={() => handleSelectColor(i)}
                    _pressed={{opacity: 0.8}}
                    w={10}
                    h={10}
                    borderRadius={'sm'}
                    mr={2}
                    key={k}
                    bg={i.color}></Pressable>
                );
              })}
          </ScrollView>
        </HStack>

        <LongButton
          mt={6}
          colorsError={colors}
          btnBg={colors?.main_btn_bg}
          btnTitle={lang?.add}
          btnPress={handleAddCategory}
        />
      </VStack>
    </Modal>
  );
};

export default CreateCategory;
