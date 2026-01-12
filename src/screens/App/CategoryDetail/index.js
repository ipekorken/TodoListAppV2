import {PaddingWrapper, TodoFab, Wrapper} from '@/components';
import React from 'react';
import TodoList from './todoList';

const CategoryDetailScreen = ({route}) => {
  const {category_id, category_color, category_name} = route.params;

  return (
    <Wrapper
      category_id={category_id}
      categoryBg={category_color}
      isHeader={true}
      screenName={category_name}
      headerType={'category'}>
      <PaddingWrapper>
        <TodoFab category_id={category_id} categoryBg={category_color} />
        <TodoList category_id={category_id} category_color={category_color} />
      </PaddingWrapper>
    </Wrapper>
  );
};

export default CategoryDetailScreen;
