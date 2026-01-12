import {onValue, push, ref, remove, set, update} from 'firebase/database';
import {db} from './fb/db';
import {setToken, setUserId, setUserInfo} from '@/redux';
import store from '@/redux/store';

export function removeAccount(userId) {
  let dbref = ref(db, 'users/' + userId);
  remove(dbref);
  store.dispatch(setToken(null));
  store.dispatch(setUserId(null));
  store.dispatch(setUserInfo(null));
}

export function generateRandomToken() {
  let token = '';
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

  for (let i = 0; i < 64; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    token += characters.charAt(randomIndex);
  }

  return token;
}

export function onRegister(data) {
  let dbref = ref(db, 'users/');
  const newRef = push(dbref);
  set(newRef, {
    id: newRef.key,
    email: data.email,
    password: data.password,
    isAdmin: false,
    isMonthlySubscription: false,
    isAnnualSubscription: false,
  });
  const newToken = generateRandomToken();
  store.dispatch(setToken(newToken));
  store.dispatch(setUserId(newRef.key));
  store.dispatch(
    setUserInfo({
      email: data.email,
      id: newRef.key,
      isAdmin: false,
      isMonthlySubscription: false,
      isAnnualSubscription: false,
    }),
  );
}

export function getUserInfo(userId) {
  onValue(ref(db, 'users/' + userId), snapshot => {
    const data = snapshot.val();
    if (data) {
      store.dispatch(setUserInfo(data));
    }
  });
}

export function addCategory(data, userId) {
  let dbref = ref(db, 'users/' + userId + '/categories/');
  const newRef = push(dbref);
  set(newRef, {
    category_name: data.category_name,
    category_icon: data.category_icon,
    category_color: data.category_color,
    category_id: newRef.key,
  });
}

export function removeCategory(userId, categoryId) {
  let dbref = ref(db, 'users/' + userId + '/categories/' + categoryId);
  remove(dbref);
}

export function addTodo(data, userId, categoryId) {
  let dbref = ref(
    db,
    'users/' + userId + '/categories/' + categoryId + '/todos/',
  );
  const newRef = push(dbref);
  set(newRef, {
    todo_text: data.todo_text,
    todo_date: data.todo_date,
    todo_status: 0,
    todo_id: newRef.key,
  });
}

export function changeTodoStatus(userId, categoryId, todoId, todoStatus) {
  let dbref = ref(
    db,
    'users/' + userId + '/categories/' + categoryId + '/todos/' + todoId,
  );
  update(dbref, {
    todo_status: todoStatus == 1 ? 0 : 1,
  });
}

export function removeTodo(userId, categoryId, todoId) {
  let dbref = ref(
    db,
    'users/' + userId + '/categories/' + categoryId + '/todos/' + todoId,
  );
  remove(dbref);
}

export function addUserCategoryColor(userId, data) {
  let dbref = ref(db, 'users/' + userId + '/user_category_colors/');
  const newRef = push(dbref);
  set(newRef, {
    id: newRef.key,
    color: data.color,
    color_add_date: data.color_add_date,
  });
}

export function addSubInfoToUser(
  userId,
  isMonthly,
  isAnnual,
  transaction_date,
  data,
) {
  let dbref = ref(db, 'users/' + userId);
  update(dbref, {
    isMonthlySubscription: isMonthly ? true : false,
    isAnnualSubscription: isAnnual ? true : false,
    transaction_date: transaction_date,
    transaction_receipt: data,
  });
}
