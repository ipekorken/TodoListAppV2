import {FlatList, Skeleton} from 'native-base';
import React from 'react';
import {useSelector} from 'react-redux';

const CategorySkeleton = ({isLoaded}) => {
  const ww = useSelector(state => state.app.ww);
  const skeletonArr = [1, 2, 3, 4, 5, 6];

  const RenderSkeleton = () => {
    return (
      <Skeleton
        isLoaded={isLoaded}
        _pressed={{opacity: 0.8}}
        borderRadius={ww * 0.1}
        mb={6}
        w={40}
        h={40}
      />
    );
  };

  return (
    <FlatList
      columnWrapperStyle={{justifyContent: 'space-between'}}
      contentContainerStyle={{justifyContent: 'space-between'}}
      data={skeletonArr}
      keyExtractor={(item, index) => index}
      renderItem={RenderSkeleton}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      numColumns={2}
      bounces={false}
    />
  );
};

export default CategorySkeleton;
