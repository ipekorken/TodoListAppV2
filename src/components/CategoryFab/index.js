import {useColors} from '@/config';
import {setOpenCategoryFab} from '@/redux';
import {AddIcon, View, Pressable} from 'native-base';
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';

const CategoryFab = () => {
  const colors = useColors();
  const dispatch = useDispatch();
  const wh = useSelector(state => state.app.wh);

  function openFab() {
    dispatch(setOpenCategoryFab(true));
  }

  return (
    <View
      pr={6}
      zIndex={1}
      mt={wh * 0.5}
      position={'absolute'}
      alignSelf={'flex-end'}>
      <Pressable
        onPress={openFab}
        _pressed={{opacity: 0.8}}
        alignSelf={'flex-end'}
        bg={colors?.main_btn_bg}
        borderRadius={'full'}
        w={16}
        h={16}
        alignItems={'center'}
        justifyContent={'center'}>
        <AddIcon size={6} color={colors?.main_btn_txt} />
      </Pressable>
    </View>
  );
};

export default CategoryFab;
