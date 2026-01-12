import {CustomInput, LongButton, PaddingWrapper, Wrapper} from '@/components';
import {useColors, useLanguage} from '@/config';
import {setToken, setUserId, setUserInfo} from '@/redux';
import {db, generateRandomToken} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {onValue, ref} from 'firebase/database';
import {Image, VStack} from 'native-base';
import React, {useEffect, useRef, useState} from 'react';
import {Alert} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {sha256} from 'react-native-sha256';
import {useDispatch, useSelector} from 'react-redux';

const LoginScreen = () => {
  const dispatch = useDispatch();
  const lang = useLanguage();
  const colors = useColors();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailRef = useRef();
  const passwordRef = useRef();
  const darkMode = useSelector(state => state.config.darkMode);

  const [users, setUsers] = useState([]);

  function getUserEmails() {
    onValue(
      ref(db, 'users/'),
      snapshot => {
        const data = snapshot.val();
        if (data) {
          const users = Object.values(data);
          const usersArr = users?.map(i => {
            return i;
          });
          setUsers(usersArr);
        }
      },
      {
        onlyOnce: true,
      },
    );
  }

  const hashPassword = async () => {
    try {
      const hash = await sha256(password);
      return hash.toString('hex');
    } catch (error) {
      console.error('Hashing error:', error);
    }
  };

  useEffect(() => {
    getUserEmails();
  }, []);

  async function handleLogin() {
    if (email == '') {
      Alert.alert(lang?.null_email_alert);
    } else if (password == '') {
      Alert.alert(lang?.null_password_alert);
    } else {
      const thisUser = users?.filter(f => {
        return f.email == email;
      });
      if (thisUser) {
        const hashedPassword = await hashPassword(password);
        if (hashedPassword == thisUser[0]?.password) {
          const newToken = generateRandomToken();
          dispatch(setToken(newToken));
          dispatch(setUserId(thisUser[0]?.id));
          onValue(
            ref(db, 'users/' + thisUser[0]?.id),
            snapshot => {
              const data = snapshot.val();
              if (data) {
                dispatch(setUserInfo(data));
              }
            },
            {
              onlyOnce: true,
            },
          );
        } else {
          Alert.alert(lang?.incorrect_auth_info);
        }
      } else {
        Alert.alert(lang?.incorrect_auth_info);
      }
    }
  }

  function goRegister() {
    navigation.navigate('RegisterScreen');
  }

  return (
    <Wrapper isHeader={true} screenName={lang?.welcome} headerType={'title'}>
      <PaddingWrapper>
        <VStack mb={44} flex={1} justifyContent={'space-between'}>
          <KeyboardAwareScrollView>
            <VStack>
              <Image
                alignSelf={'center'}
                h={187}
                w={197}
                alt="logo"
                source={
                  darkMode
                    ? require('../../../assets/images/darklogo.png')
                    : require('../../../assets/images/lightlogo.png')
                }
              />
              <CustomInput
                mt={6}
                inputTitle={lang?.email}
                value={email}
                setInput={setEmail}
                inputRef={emailRef}
                isPhoneInput={false}
                onSubmitEditing={() => passwordRef.current.focus()}
                returnKeyType="next"
                keyboardType={'email-address'}
              />
              <CustomInput
                mt={6}
                inputTitle={lang?.password}
                value={password}
                setInput={setPassword}
                inputRef={passwordRef}
                isPhoneInput={false}
                returnKeyType="done"
                secureTextEntry={true}
              />
            </VStack>
          </KeyboardAwareScrollView>
          <LongButton btnPress={handleLogin} btnTitle={lang?.sign_in} />
          <LongButton
            mt={2}
            btnBg={colors?.inactive_btn_bg}
            btnPress={goRegister}
            btnTitle={lang?.sign_up}
          />
        </VStack>
      </PaddingWrapper>
    </Wrapper>
  );
};

export default LoginScreen;
