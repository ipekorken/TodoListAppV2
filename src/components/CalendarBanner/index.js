import {useColors, useLanguage} from '@/config';
import {View, Text, Pressable} from 'native-base';
import React, {useEffect, useRef, useState} from 'react';
import CalendarStrip from 'react-native-calendar-strip';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import 'moment/locale/tr';
import 'moment/locale/en-gb';
import {setCalendarDate} from '@/redux';

const CalendarBanner = () => {
  const dispatch = useDispatch();
  const lang = useLanguage();
  const colors = useColors();
  const ww = useSelector(state => state.app.ww);
  const wh = useSelector(state => state.app.wh);
  const language = useSelector(state => state.config.language);
  const calendarRef = useRef();
  const [selectedDate, setSelectedDate] = useState(moment());

  function goToToday() {
    if (calendarRef.current) {
      calendarRef.current.setSelectedDate(moment());
    }
  }

  useEffect(() => {
    dispatch(setCalendarDate(moment(selectedDate).format('YYYY-MM-DD')));
  }, []);

  return (
    <View
      borderTopWidth={2}
      borderTopColor={colors?.app_bg}
      shadow={1}
      bg={colors?.app_border}
      borderBottomLeftRadius={ww * 0.1}
      borderBottomRightRadius={ww * 0.1}>
      <CalendarStrip
        ref={calendarRef}
        selectedDate={selectedDate}
        onDateSelected={date => {
          //console.log('date: ', date);
          setSelectedDate(date);
          dispatch(setCalendarDate(moment(date).format('YYYY-MM-DD')));
        }}
        locale={{
          name: language?.startsWith('tr') ? 'tr' : 'en',
          config: moment.localeData(language?.startsWith('tr') ? 'tr' : 'en'),
        }}
        calendarAnimation={{type: 'sequence', duration: 30}}
        daySelectionAnimation={{
          type: 'border',
          duration: 200,
          borderWidth: 1,
          borderHighlightColor: 'transparent',
        }}
        style={{
          height: wh * 0.15,
          paddingTop: wh * 0.02,
          paddingBottom: wh * 0.02,
          borderWidth: 0,
        }}
        calendarHeaderStyle={{
          color: colors?.app_txt,
          fontSize: 20,
          fontWeight: '600',
          marginTop: 5,
          fontFamily: 'Poppins',
        }}
        calendarColor={colors?.app_border}
        dateNumberStyle={{color: colors?.app_txt}}
        dateNameStyle={{
          color: colors?.app_txt,
          fontSize: 14,
          fontWeight: '600',
          marginBottom: wh * 0.003,
          fontFamily: 'Poppins',
        }}
        highlightDateContainerStyle={{
          borderWidth: 0,
        }}
        highlightDateNumberStyle={{
          color: colors?.main_btn_bg,
          fontFamily: 'Poppins',
          fontSize: 16,
          fontWeight: '800',
        }}
        highlightDateNameStyle={{
          color: colors?.main_btn_bg,
          fontSize: 18,
          fontWeight: '800',
          marginBottom: wh * 0.003,
          fontFamily: 'Poppins',
        }}
        disabledDateNameStyle={{
          color: colors?.main_btn_txt,
          fontSize: 16,
          fontWeight: '600',
          marginBottom: wh * 0.003,
          fontFamily: 'Poppins',
        }}
        disabledDateNumberStyle={{color: colors?.main_btn_txt}}
        iconContainer={{flex: 0.1}}
        scrollable={true}
        // markedDates={}
      />
      <View px={20} mb={2}>
        <Pressable
          onPress={goToToday}
          _pressed={{opacity: 0.8}}
          py={2}
          borderRadius={20}
          bg={colors?.main_btn_bg}
          alignItems={'center'}
          justifyContent={'center'}>
          <Text fontWeight={'600'} fontSize={14} color={colors?.main_btn_txt}>
            {lang?.show_today}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default CalendarBanner;
