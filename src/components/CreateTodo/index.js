import {useColors, useLanguage} from '@/config';
import {setOpenTodoFab, setOpenTodoPremiumAlert} from '@/redux';
import {Modal, VStack} from 'native-base';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import CustomInput from '../CustomInput';
import LongButton from '../LongButton';
import {addSubInfoToUser, addTodo, db, getUserInfo} from '@/utils';
import {onValue, ref} from 'firebase/database';
import * as RNIap from 'react-native-iap';
import {Platform} from 'react-native';

const CreateTodo = () => {
  const dispatch = useDispatch();
  const colors = useColors();
  const lang = useLanguage();
  const openTodoFab = useSelector(state => state.app.openTodoFab);
  const categoryId = useSelector(state => state.app.categoryId);
  const userId = useSelector(state => state.user.userId);
  const userInfo = useSelector(state => state.user.userInfo);
  const ww = useSelector(state => state.app.ww);
  const calendarDate = useSelector(state => state.app.calendarDate);
  const [categoryTodos, setCategoryTodos] = useState([]);

  const [todoTxt, setTodoTxt] = useState('');

  function getCategoryTodos() {
    onValue(
      ref(db, 'users/' + userId + '/categories/' + categoryId + '/todos/'),
      snapshot => {
        const data = snapshot.val();
        if (data) {
          const todos = Object.values(data);
          const todosArr = todos?.map(i => {
            return i;
          });
          const thisDateTodos = todosArr?.filter(f => {
            return f.todo_date == calendarDate;
          });
          setCategoryTodos(thisDateTodos);
        }
      },
    );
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
    getCategoryTodos();
    getUserInfo(userId);
    checkSubscription();
  }, []);

  function closeFab() {
    dispatch(setOpenTodoFab(false));
    setTodoTxt('');
  }

  function handleAddTodo() {
    if (todoTxt !== '') {
      let data = {
        todo_text: todoTxt,
        todo_date: calendarDate,
      };
      if (
        userInfo?.isAdmin ||
        userInfo?.isMonthlySubscription ||
        userInfo?.isAnnualSubscription
      ) {
        addTodo(data, userId, categoryId);
        dispatch(setOpenTodoFab(false));
        setTodoTxt('');
      } else {
        // if (categoryTodos?.length >= 10) {
        //   //pre
        //   dispatch(setOpenTodoFab(false));
        //   setTodoTxt('');
        //   dispatch(setOpenTodoPremiumAlert(true));
        // } else {
        addTodo(data, userId, categoryId);
        dispatch(setOpenTodoFab(false));
        setTodoTxt('');
        // }
      }

      //abonelik onaylanınca yorum satırını açıp aşağıdaki kodu sileceğiz.
      // addTodo(data, userId, categoryId);
      // dispatch(setOpenTodoFab(false));
      // setTodoTxt('');
    }
  }

  return (
    <Modal isOpen={openTodoFab} onClose={closeFab}>
      <VStack p={6} bg={colors?.app_bg} w={ww * 0.8} borderRadius={ww * 0.1}>
        <CustomInput
          colorsError={colors}
          mt={6}
          inputTitle={lang?.todo_title}
          value={todoTxt}
          setInput={setTodoTxt}
          isPhoneInput={false}
          returnKeyType="done"
          multiline={true}
        />

        <LongButton
          mt={6}
          colorsError={colors}
          btnBg={colors?.main_btn_bg}
          btnTitle={lang?.add}
          btnPress={handleAddTodo}
        />
      </VStack>
    </Modal>
  );
};

export default CreateTodo;
