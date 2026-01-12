import {extendTheme} from 'native-base';
import {useSelector} from 'react-redux';

export function useColors() {
  const darkMode = useSelector(state => state.config.darkMode);
  return darkMode ? theme?.colors?.darkTheme : theme?.colors?.lightTheme;
}

const appColors = {
  lightTheme: {
    app_bg: '#FFFFFF',
    app_txt: '#212121',
    app_border: '#f0f0f0',
    category_icon_color: '#FFFFFF',
    category_txt_color: '#FFFFFF',
    default_todo_bg: '#ebebeb',
    completed_todo_bg: '#73CE69',
    todo_txt_color: '#FFFFFF',
    delete_btn_bg: '#AA3333',
    complete_btn_bg: '#307E27',
    not_complete_btn_bg: '#FFEA7B',
    main_btn_bg: '#4281FF',
    main_btn_txt: '#FFFFFF',
    inactive_btn_bg: '#bababa',
  },
  darkTheme: {
    app_bg: '#212121',
    app_txt: '#FFFFFF',
    app_border: '#2e2e2e',
    category_icon_color: '#212121',
    category_txt_color: '#212121',
    default_todo_bg: '#3d3d3d',
    completed_todo_bg: '#73CE69',
    todo_txt_color: '#212121',
    delete_btn_bg: '#AA3333',
    complete_btn_bg: '#307E27',
    not_complete_btn_bg: '#FFEA7B',
    main_btn_bg: '#548dff',
    main_btn_txt: '#FFFFFF',
    inactive_btn_bg: '#bababa',
  },
};

export const theme = extendTheme({
  colors: appColors,
  fontConfig: {
    Poppins: {
      800: {
        normal: 'Poppins-Bold',
        italic: 'Poppins-BoldItalic',
      },
      600: {
        normal: 'Poppins-Medium',
        italic: 'Poppins-MediumItalic',
      },
      400: {
        normal: 'Poppins-Regular',
        italic: 'Poppins-Italic',
      },
      200: {
        normal: 'Poppins-Thin',
        italic: 'Poppins-ThinItalic',
      },
    },
  },
  fonts: {
    light: 'Poppins-Thin',
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    bold: 'Poppins-Bold',
    heavy: 'Poppins-Bold',
  },
});
