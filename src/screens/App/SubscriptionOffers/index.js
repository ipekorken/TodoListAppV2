import {LongButton, PaddingWrapper, Wrapper} from '@/components';
import {useColors, useLanguage} from '@/config';
import {useNavigation} from '@react-navigation/native';
import {View, Text, Image, ScrollView, Pressable, VStack} from 'native-base';
import React, {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {withIAPContext} from 'react-native-iap';
import {Platform} from 'react-native';
import * as RNIap from 'react-native-iap';
import {addSubInfoToUser, getUserInfo} from '@/utils';
import WebView from 'react-native-webview';

const SubsciptionOffers = () => {
  const dispatch = useDispatch();
  const colors = useColors();
  const lang = useLanguage();
  const navigation = useNavigation();
  const userId = useSelector(state => state.user.userId);
  const ww = useSelector(state => state.app.ww);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [subProducts, setSubProducts] = useState(null);
  const webviewRef = useRef(null);
  const sdkWebUrl = 'https://sandbox-mobil-sdk.iyzipay.com/';

  const sub_skus = Platform.select({
    // ios: [
    //   'com.tigonproject.todolistapp.yearly',
    //   'com.tigonproject.todolistapp.monthly',
    // ],
    android: [
      'com.tigonproject.todolistapp.annual',
      'com.tigonproject.todolistapp.monthly',
    ],
  });

  const fetchProducts = async () => {
    if (Platform.OS == 'android') {
      try {
        await RNIap.initConnection();
        const products = await RNIap.getSubscriptions({
          skus: sub_skus,
        });
        console.log('products: ', products);
        setSubProducts(products);
      } catch (error) {
        console.error('Error occurred while fetching products', error.message);
      }
    }
  };

  useEffect(() => {
    fetchProducts();
    checkSubscription();
  }, []);

  function handleBuy() {
    if (selectedSubscription) {
      handleBuySubscription(
        selectedSubscription.productId,
        selectedSubscription.subscriptionOfferDetails[0].offerToken,
      );
    }
  }

  const handleBuySubscription = async (productId, offerToken) => {
    if (Platform.OS == 'android') {
      console.log('handleBuySubscription run');
      try {
        const buySubscriptionRes = await RNIap.requestSubscription({
          sku: productId,
          ...(offerToken && {
            subscriptionOffers: [{sku: productId, offerToken}],
          }),
        });
        console.log('buySubscriptionRes: ', buySubscriptionRes);
        let isMonthly =
          productId == 'com.tigonproject.todolistapp.monthly' ||
          'com.tigonproject.todolistapp.yearly'
            ? true
            : false;
        let isAnnual =
          productId == 'com.tigonproject.todolistapp.annual' ? true : false;
        addSubInfoToUser(
          userId,
          isMonthly,
          isAnnual,
          buySubscriptionRes[0].transactionDate,
          JSON.parse(buySubscriptionRes[0].transactionReceipt),
        );
        navigation.pop();
      } catch (error) {
        console.log('err');
        if (error instanceof RNIap.PurchaseError) {
          console.log('1');
          errorLog({message: `[${error.code}]: ${error.message}`, error});
        } else {
          console.log('2');
          console.log(error);
          errorLog({message: 'handleBuySubscription', error});
        }
      }
    }
  };

  const checkSubscription = async () => {
    if (Platform.OS == 'android') {
      try {
        const purchases = await RNIap.getAvailablePurchases();
        const hasActiveSubscription = purchases.some(
          purchase =>
            purchase.productId === 'com.tigonproject.todolistapp.annual' ||
            'com.tigonproject.todolistapp.yearly' ||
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

  function handleAnnual() {
    setSelectedSubscription('annual');
  }

  function handleMonthly() {
    setSelectedSubscription('monthly');
  }

  const onPageLoadEnd = async ({nativeEvent}) => {
    // Generate of the JSON Object required to initialize Sdk and PWI payment;
    // Descriptions of these parameters can be found in the Integration Document.
    const paymentBody = {
      locale: 'tr',
      conversationId: '123456789',
      paidPrice: '50.19',
      enabledInstallments: [2, 3, 6, 9],
      price: '50.19',
      paymentGroup: 'PRODUCT',
      paymentSource: 'MOBILE_SDK',
      callbackUrl: 'https://www.merchant.com/callback',
      currency: 'TRY',
      basketId: 'B67832',
      buyer: {
        id: 'BY789',
        name: 'John',
        surname: 'Buyer',
        identityNumber: '74300864791',
        email: 'john.buyer@mail.com',
        gsmNumber: '+905555555555',
        registrationAddress: 'Adres',
        city: 'Istanbul',
        country: 'Turkey',
        ip: 'buyer Ip',
      },
      shippingAddress: {
        address: 'Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1',
        contactName: 'John Buyer',
        city: 'Istanbul',
        country: 'Turkey',
      },
      billingAddress: {
        address: 'Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1',
        contactName: 'John Buyer',
        city: 'Istanbul',
        country: 'Turkey',
      },
      basketItems: [
        {
          id: 'BI101',
          price: '50.19',
          name: 'Binocular',
          category1: 'Collectibles',
          itemType: 'PHYSICAL',
        },
      ],
      mobileDeviceInfoDto: {
        operatingSystemVersion: 'iOS - 13',
        model: 'iPhone 10',
        brand: 'Apple',
      },
    };
    const thirdPartyClientId = '3394052_Sandbox Merchant Name - 3394052';
    const thirdPartyClientSecret = '50417182953394052';
    const merchantApiKey = 'sandbox-NUyQIZzM7uvTRB9W379iHtf8TGp6CjP5';
    const merchantSecretKey = 'sandbox-QZQsSu0JnLu3qrcXx7ody7DkuzPwKyKW';

    // An additional condition has been added to the if query to understand that the page opened here is the sdk page.
    if (!nativeEvent?.code && nativeEvent.url === sdkWebUrl) {
      // Send the created JSON Object to the sdk side to initialize the Sdk and the PWI payment;
      webviewRef.current.postMessage(
        JSON.stringify({
          thirdPartyClientId,
          thirdPartyClientSecret,
          merchantApiKey,
          merchantSecretKey,
          paymentBody,
          sdkType: 'pwi',
        }),
      );
    }
  };

  return (
    <Wrapper isHeader={true} screenName={lang?.buy} headerType={'back'}>
      <WebView
        ref={webviewRef}
        style={{width: ww, flex: 1}}
        onLoadEnd={onPageLoadEnd}
        source={{uri: sdkWebUrl}}
      />
      <PaddingWrapper>
        <ScrollView mb={3}>
          <Text
            textAlign={'center'}
            fontFamily={'body'}
            fontWeight={'600'}
            fontSize={30}
            color={colors?.app_txt}>
            {lang?.get_premium}
          </Text>
          <Text
            mt={2}
            mx={10}
            textAlign={'center'}
            fontFamily={'body'}
            fontWeight={'600'}
            fontSize={16}
            color={colors?.app_txt}>
            {lang?.get_premium2}
          </Text>
          <View mt={3}>
            <Image
              alt="offerimg"
              source={require('../../../assets/images/offerImg.png')}
            />
          </View>
          {Platform.OS == 'android' &&
            subProducts?.map((i, k) => {
              return (
                <Pressable
                  key={k}
                  onPress={() => {
                    setSelectedSubscription(i);
                  }}
                  _pressed={{opacity: 0.8}}
                  bg={colors?.app_border}
                  borderColor={
                    selectedSubscription?.productId == i?.productId
                      ? colors?.main_btn_bg
                      : colors?.app_border
                  }
                  borderWidth={3}
                  borderRadius={'2xl'}
                  mt={3}
                  py={2}
                  px={3}>
                  <VStack>
                    <Text
                      fontFamily={'body'}
                      fontWeight={'800'}
                      fontSize={20}
                      color={colors?.app_txt}>
                      {i?.name}
                    </Text>
                    <Text
                      mt={1}
                      fontFamily={'body'}
                      fontWeight={'600'}
                      fontSize={16}
                      color={colors?.app_txt}>
                      {`${i?.subscriptionOfferDetails[0].pricingPhases.pricingPhaseList[0].formattedPrice} ${i?.subscriptionOfferDetails[0].pricingPhases.pricingPhaseList[0].priceCurrencyCode}`}
                    </Text>
                    <Text
                      mt={1}
                      fontFamily={'body'}
                      fontWeight={'400'}
                      fontSize={14}
                      color={colors?.delete_btn_bg}>
                      {i.productId == 'com.tigonproject.todolistapp.monthly'
                        ? lang?.unlimited_month_text
                        : lang?.unlimited_year_text}
                    </Text>
                  </VStack>
                </Pressable>
              );
            })}
          {Platform.OS == 'ios' && (
            <>
              <Pressable
                onPress={handleAnnual}
                _pressed={{opacity: 0.8}}
                bg={colors?.app_border}
                borderColor={
                  selectedSubscription == 'annual'
                    ? colors?.main_btn_bg
                    : colors?.app_border
                }
                borderWidth={3}
                borderRadius={'2xl'}
                mt={3}
                py={2}
                px={3}>
                <VStack>
                  <Text
                    fontFamily={'body'}
                    fontWeight={'800'}
                    fontSize={20}
                    color={colors?.app_txt}>
                    {lang?.annual}
                  </Text>
                  <Text
                    mt={1}
                    fontFamily={'body'}
                    fontWeight={'600'}
                    fontSize={16}
                    color={colors?.app_txt}>
                    {`$30 / ${lang?.annual}`}
                  </Text>
                </VStack>
              </Pressable>
              <Pressable
                onPress={handleMonthly}
                _pressed={{opacity: 0.8}}
                bg={colors?.app_border}
                borderColor={
                  selectedSubscription == 'monthly'
                    ? colors?.main_btn_bg
                    : colors?.app_border
                }
                borderWidth={3}
                borderRadius={'2xl'}
                mt={3}
                py={2}
                px={3}
                mb={3}>
                <VStack>
                  <Text
                    fontFamily={'body'}
                    fontWeight={'800'}
                    fontSize={20}
                    color={colors?.app_txt}>
                    {lang?.monthly}
                  </Text>
                  <Text
                    mt={1}
                    fontFamily={'body'}
                    fontWeight={'600'}
                    fontSize={16}
                    color={colors?.app_txt}>
                    {`$2.99 / ${lang?.month}`}
                  </Text>
                </VStack>
              </Pressable>
            </>
          )}
        </ScrollView>
        <LongButton btnPress={handleBuy} btnTitle={lang?.buy} />
        <LongButton
          mb={6}
          mt={3}
          btnPress={() => navigation.pop()}
          btnTitle={lang?.continue_free}
          btnBg={colors?.inactive_btn_bg}
        />
      </PaddingWrapper>
    </Wrapper>
  );
};

export default SubsciptionOffers;
