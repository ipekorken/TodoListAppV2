import {push, ref, set} from 'firebase/database';
import {db} from './fb/db';

export function initialCategoryIcon(userId) {
  let dbref = ref(db, 'users/' + userId + '/categories/');
  const newRef = push(dbref);
  set(newRef, {
    id: newRef.key,
    iconName: 'shape-square-rounded-plus',
  });
}

export function addCategoryIcon(iconName) {
  let dbref = ref(db, 'category_icons/');
  const newRef = push(dbref);
  set(newRef, {
    id: newRef.key,
    iconName: iconName,
  });
}

export function addCategoryColor(data) {
  let dbref = ref(db, 'category_colors/');
  const newRef = push(dbref);
  set(newRef, {
    id: newRef.key,
    color: data.color,
    color_add_date: data.color_add_date,
  });
}
