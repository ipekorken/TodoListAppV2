import {useColors, useLanguage} from '@/config';
import {setOpenColorPalette} from '@/redux';
import {Modal, View} from 'native-base';
import React, {useState} from 'react';
import ColorPicker from 'react-native-wheel-color-picker';
import {useDispatch, useSelector} from 'react-redux';
import LongButton from '../LongButton';
import {addUserCategoryColor} from '@/utils';
import moment from 'moment';

const ColorPalette = () => {
  const colors = useColors();
  const lang = useLanguage();
  const dispatch = useDispatch();
  const openColorPalette = useSelector(state => state.app.openColorPalette);
  const userId = useSelector(state => state.user.userId);
  const ww = useSelector(state => state.app.ww);
  const [selectedColor, setSelectedColor] = useState(null);

  function closeFab() {
    dispatch(setOpenColorPalette(false));
  }

  function handleAddColor() {
    let data = {
      color: selectedColor,
      color_add_date: moment().format('YYYY-MM-DD'),
    };
    addUserCategoryColor(userId, data);
    dispatch(setOpenColorPalette(false));
  }

  return (
    <Modal zIndex={100} isOpen={openColorPalette} onClose={closeFab}>
      <View
        bg={colors?.app_bg}
        w={ww * 0.8}
        h={ww}
        p={6}
        borderRadius={ww * 0.1}>
        <ColorPicker
          onColorChange={color => setSelectedColor(color)}
          thumbSize={40}
          sliderSize={30}
          noSnap={true}
          row={false}
          useNativeDriver={false}
          useNativeLayout={false}
        />
        <LongButton
          mt={6}
          colorsError={colors}
          btnBg={colors?.main_btn_bg}
          btnTitle={lang?.add}
          btnPress={handleAddColor}
        />
      </View>
    </Modal>
  );
};

export default ColorPalette;
