import {
  CalendarBanner,
  CategoryFab,
  PaddingWrapper,
  Wrapper,
} from '@/components';
import React from 'react';
import CategoryList from './categoryList';

const HomeScreen = () => {
  return (
    <Wrapper isCalendarBanner={true}>
      <CalendarBanner />
      <PaddingWrapper>
        <CategoryList />
        <CategoryFab />
      </PaddingWrapper>
    </Wrapper>
  );
};

export default HomeScreen;
