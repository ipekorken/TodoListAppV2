import {CategoryIcon} from '@/assets';
import {CategorySkeleton} from '@/components';
import {useColors} from '@/config';
import {setCategoryId} from '@/redux';
import {db} from '@/utils';
import {useNavigation} from '@react-navigation/native';
import {onValue, ref} from 'firebase/database';
import {View, Text, FlatList, Pressable} from 'native-base';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';

const CategoryList = () => {
  const dispatch = useDispatch();
  const colors = useColors();
  const navigation = useNavigation();
  const ww = useSelector(state => state.app.ww);
  const userId = useSelector(state => state.user.userId);
  const calendarDate = useSelector(state => state.app.calendarDate);
  const [userCategories, setUserCategories] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  function getUserCategories() {
    onValue(ref(db, 'users/' + userId + '/categories/'), snapshot => {
      const data = snapshot.val();
      if (data) {
        const categories = Object.values(data);
        const categoriesArr = categories?.map(i => {
          return i;
        });
        // console.log('categoriesArr: ', categoriesArr);
        setUserCategories(categoriesArr);
        setIsLoaded(true);
      } else {
        setUserCategories([]);
        setIsLoaded(true);
      }
    });
  }

  useEffect(() => {
    getUserCategories();
  }, [userId]);

  function goCategoryDetail(item) {
    dispatch(setCategoryId(item.category_id));
    navigation.navigate('CategoryDetailScreen', {
      category_id: item.category_id,
      category_color: item.category_color?.color,
      category_name: item.category_name,
    });
  }

  function checkCompletedTodos(item) {
    if (item?.todos) {
      const itemTodos = Object.values(item?.todos);
      const filteredItemTodos = itemTodos?.filter(f => {
        return f.todo_date == calendarDate && f.todo_status == 0;
      });
      if (filteredItemTodos?.length > 0) {
        return (
          <View position={'absolute'} w={40} h={40} alignItems={'flex-end'}>
            <View
              bg={'red.500'}
              w={8}
              h={8}
              alignItems={'center'}
              justifyContent={'center'}
              borderRadius={'full'}>
              <Text
                fontFamily={'body'}
                fontWeight={'600'}
                fontSize={14}
                color={colors?.app_bg}>
                {filteredItemTodos?.length}
              </Text>
            </View>
          </View>
        );
      }
    }
  }

  const RenderCategories = ({item}) => {
    return (
      <>
        <Pressable
          shadow={2}
          onPress={() => goCategoryDetail(item)}
          _pressed={{opacity: 0.8}}
          borderRadius={ww * 0.1}
          mb={6}
          bg={item?.category_color?.color}
          w={40}
          h={40}
          alignItems={'center'}
          justifyContent={'center'}>
          {checkCompletedTodos(item)}
          <CategoryIcon
            iconName={item?.category_icon?.iconName}
            color={colors?.app_bg}
            size={40}
          />
          <Text
            textAlign={'center'}
            mt={4}
            fontFamily={'body'}
            fontWeight={'600'}
            fontSize={20}
            color={colors?.app_bg}>
            {item?.category_name}
          </Text>
        </Pressable>
      </>
    );
  };
  return (
    <View flex={1}>
      {!isLoaded && <CategorySkeleton isLoaded={isLoaded} />}
      <FlatList
        columnWrapperStyle={{justifyContent: 'space-between'}}
        contentContainerStyle={{justifyContent: 'space-between'}}
        data={userCategories}
        keyExtractor={item => item.category_id}
        renderItem={RenderCategories}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        numColumns={2}
        bounces={false}
      />
    </View>
  );
};

export default CategoryList;
