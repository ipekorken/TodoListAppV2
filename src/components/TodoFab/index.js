import {useColors} from '@/config';
import {setCategoryId, setOpenTodoFab} from '@/redux';
import {AddIcon, View, Pressable} from 'native-base';
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';

const TodoFab = ({category_id, categoryBg}) => {
  const colors = useColors();
  const dispatch = useDispatch();
  const wh = useSelector(state => state.app.wh);

  function openFab() {
    dispatch(setCategoryId(category_id));
    dispatch(setOpenTodoFab(true));
  }

  return (
    <View
      pr={6}
      zIndex={1}
      mt={wh * 0.63}
      position={'absolute'}
      alignSelf={'flex-end'}>
      <Pressable
        onPress={openFab}
        _pressed={{opacity: 0.8}}
        alignSelf={'flex-end'}
        bg={categoryBg}
        borderRadius={'full'}
        w={16}
        h={16}
        alignItems={'center'}
        justifyContent={'center'}>
        <AddIcon size={6} color={colors?.app_txt} />
      </Pressable>
    </View>
  );
};

export default TodoFab;
