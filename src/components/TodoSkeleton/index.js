import {FlatList, Skeleton} from 'native-base';
import React from 'react';
import {useSelector} from 'react-redux';

const TodoSkeleton = ({isLoaded}) => {
  const ww = useSelector(state => state.app.ww);
  const skeletonArr = [1, 2, 3, 4, 5, 6];

  const RenderSkeleton = () => {
    return (
      <Skeleton
        isLoaded={isLoaded}
        mb={6}
        w={'full'}
        borderRadius={'3xl'}
        h={32}
      />
    );
  };

  return (
    <FlatList
      data={skeletonArr}
      keyExtractor={(item, index) => index}
      renderItem={RenderSkeleton}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      bounces={false}
    />
  );
};

export default TodoSkeleton;
