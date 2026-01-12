import {HStack, Pressable, AddIcon} from 'native-base';
import React, {useState} from 'react';
import {addCategoryColor, addCategoryIcon} from '@/utils';
import {CustomInput, PaddingWrapper, Wrapper} from '@/components';
import {useColors, useLanguage} from '@/config';
import moment from 'moment';

const AdminScreen = () => {
  const lang = useLanguage();
  const colors = useColors();

  const [categoryIconName, setCategoryIconName] = useState('');

  const [categoryColorName, setCategoryColorName] = useState('');

  function handleCategoryIcon() {
    addCategoryIcon(categoryIconName);
    setCategoryIconName('');
  }

  function handleCategoryColor() {
    let data = {
      color_add_date: moment().format('YYYY-MM-DD'),
      color: categoryColorName,
    };
    addCategoryColor(data);
    setCategoryColorName('');
  }

  return (
    <Wrapper isHeader={true} screenName={lang?.admin_panel} headerType={'back'}>
      <PaddingWrapper>
        <HStack alignItems={'center'} justifyContent={'space-between'}>
          <CustomInput
            inputWidth={72}
            inputTitle={lang?.add_category_icon}
            setInput={setCategoryIconName}
            value={categoryIconName}
          />
          <Pressable
            w={8}
            h={8}
            _pressed={{opacity: 0.8}}
            onPress={handleCategoryIcon}
            alignItems={'center'}
            justifyContent={'center'}
            bg={colors?.main_btn_bg}
            py={2}
            borderRadius={'full'}
            flexDirection={'row'}>
            <AddIcon color={colors?.main_btn_txt} />
          </Pressable>
        </HStack>
        <HStack mt={6} alignItems={'center'} justifyContent={'space-between'}>
          <CustomInput
            inputWidth={72}
            inputTitle={lang?.add_category_color}
            setInput={setCategoryColorName}
            value={categoryColorName}
            placeholder={'#FFFFFF'}
          />
          <Pressable
            w={8}
            h={8}
            _pressed={{opacity: 0.8}}
            onPress={handleCategoryColor}
            alignItems={'center'}
            justifyContent={'center'}
            bg={colors?.main_btn_bg}
            py={2}
            borderRadius={'full'}
            flexDirection={'row'}>
            <AddIcon color={colors?.main_btn_txt} />
          </Pressable>
        </HStack>
      </PaddingWrapper>
    </Wrapper>
  );
};

export default AdminScreen;
