import {CategoryIcon} from '@/assets';
import {TodoSkeleton} from '@/components';
import {useColors, useLanguage} from '@/config';
import {changeTodoStatus, db, removeTodo} from '@/utils';
import {onValue, ref} from 'firebase/database';
import {View, Text, FlatList, Pressable, HStack, VStack} from 'native-base';
import React, {useEffect, useState} from 'react';
import {Alert} from 'react-native';
import {useSelector} from 'react-redux';

const TodoList = ({category_id, category_color}) => {
  const colors = useColors();
  const lang = useLanguage();
  const userId = useSelector(state => state.user.userId);
  const calendarDate = useSelector(state => state.app.calendarDate);
  const [categoryTodos, setCategoryTodos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  function getCategoryTodos() {
    onValue(
      ref(db, 'users/' + userId + '/categories/' + category_id + '/todos/'),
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
          setIsLoaded(true);
        } else {
          setCategoryTodos([]);
          setIsLoaded(true);
        }
      },
    );
  }

  useEffect(() => {
    getCategoryTodos();
  }, [category_id]);

  function handleChangeTodoStatus(todo_id, todo_status) {
    changeTodoStatus(userId, category_id, todo_id, todo_status);
  }

  function handleDeleteCategory(todo_id) {
    Alert.alert(lang.delete_todo_alert, '', [
      {
        text: lang?.cancel,
      },
      {
        text: lang?.ok,
        onPress: () => {
          removeTodo(userId, category_id, todo_id);
        },
      },
    ]);
  }

  const RenderCategoryTodos = ({item}) => {
    return (
      <HStack
        mb={6}
        borderRadius={'3xl'}
        alignItems={'center'}
        justifyContent={'space-between'}
        px={6}
        py={6}
        bg={item.todo_status == 0 ? colors?.default_todo_bg : category_color}>
        <View w={'5/6'}>
          <Text
            textDecorationLine={
              item?.todo_status == 0 ? 'none' : 'line-through'
            }
            textDecorationColor={
              item?.todo_status == 0 ? 'transparent' : 'gray.800'
            }
            fontFamily={'body'}
            fontWeight={'600'}
            fontSize={16}
            color={colors?.app_txt}>
            {item?.todo_text}
          </Text>
        </View>
        <VStack alignItems={'center'}>
          <Pressable
            _pressed={{opacity: 0.8}}
            onPress={() =>
              handleChangeTodoStatus(item?.todo_id, item?.todo_status)
            }>
            <CategoryIcon
              iconName={
                item?.todo_status == 0 ? 'check-circle' : 'refresh-circle'
              }
              color={colors?.app_txt}
              size={30}
            />
          </Pressable>
          <Pressable
            mt={1}
            _pressed={{opacity: 0.8}}
            onPress={() => handleDeleteCategory(item?.todo_id)}>
            <CategoryIcon
              iconName={'delete-circle'}
              color={colors?.app_txt}
              size={30}
            />
          </Pressable>
        </VStack>
      </HStack>
    );
  };

  return (
    <View flex={1}>
      {!isLoaded && <TodoSkeleton isLoaded={isLoaded} />}
      <FlatList
        data={categoryTodos}
        keyExtractor={item => item.todo_id}
        renderItem={RenderCategoryTodos}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        bounces={false}
      />
    </View>
  );
};

export default TodoList;
