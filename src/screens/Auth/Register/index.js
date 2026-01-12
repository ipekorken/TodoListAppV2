import {CustomInput, LongButton, PaddingWrapper, Wrapper} from '@/components';
import {useColors, useLanguage} from '@/config';
import {db, onRegister} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {onValue, ref} from 'firebase/database';
import moment from 'moment';
import {VStack} from 'native-base';
import React, {useEffect, useRef, useState} from 'react';
import {Alert} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {sha256} from 'react-native-sha256';

const RegisterScreen = () => {
  const lang = useLanguage();
  const colors = useColors();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const emailRef = useRef();
  const passwordRef = useRef();
  const passwordAgainRef = useRef();

  const [userEmails, setUserEmails] = useState([]);

  function getUserEmails() {
    onValue(
      ref(db, 'users/'),
      snapshot => {
        const data = snapshot.val();
        if (data) {
          const users = Object.values(data);
          const emails = users?.map(i => {
            return i.email;
          });
          setUserEmails(emails);
        }
      },
      {
        onlyOnce: true,
      },
    );
  }

  useEffect(() => {
    getUserEmails();
  }, []);

  async function handleRegister() {
    if (email == '') {
      Alert.alert(lang?.null_email_alert);
    } else if (password == '') {
      Alert.alert(lang?.null_password_alert);
    } else if (passwordAgain == '') {
      Alert.alert(lang?.null_password_again_alert);
    } else if (password !== passwordAgain) {
      Alert.alert(lang?.do_not_match_passwords);
    } else {
      const hash = await sha256(password);
      const hashedPassword = hash.toString('hex');
      const created_At = moment();
      // check if the email address has been used before
      if (userEmails?.includes(email)) {
        Alert.alert(lang?.email_already_use);
      } else {
        // new email address
        let data = {
          email: email,
          password: hashedPassword,
          created_At: created_At,
        };
        console.log('register data: ', data);
        onRegister(data);
      }
    }
  }

  return (
    <Wrapper isHeader={true} screenName={lang?.sign_up} headerType={'back'}>
      <PaddingWrapper>
        <VStack mb={44} flex={1} justifyContent={'space-between'}>
          <KeyboardAwareScrollView>
            <VStack>
              <CustomInput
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
                onSubmitEditing={() => passwordAgainRef.current.focus()}
                returnKeyType="next"
                secureTextEntry={true}
              />
              <CustomInput
                mt={6}
                inputTitle={lang?.password_again}
                value={passwordAgain}
                setInput={setPasswordAgain}
                inputRef={passwordAgainRef}
                isPhoneInput={false}
                returnKeyType="done"
                secureTextEntry={true}
              />
            </VStack>
          </KeyboardAwareScrollView>
          <LongButton btnPress={handleRegister} btnTitle={lang?.sign_up} />
        </VStack>
      </PaddingWrapper>
    </Wrapper>
  );
};

export default RegisterScreen;
