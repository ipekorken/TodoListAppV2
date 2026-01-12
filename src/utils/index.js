import {
  addCategoryColor,
  addCategoryIcon,
  initialCategoryIcon,
} from './admin_functions';
import {db} from './fb/db';
import {
  addCategory,
  addSubInfoToUser,
  addTodo,
  addUserCategoryColor,
  changeTodoStatus,
  generateRandomToken,
  getUserInfo,
  onRegister,
  removeAccount,
  removeCategory,
  removeTodo,
} from './functions';

export {
  db,
  initialCategoryIcon,
  addCategoryIcon,
  generateRandomToken,
  onRegister,
  addCategory,
  addCategoryColor,
  removeCategory,
  addTodo,
  changeTodoStatus,
  removeTodo,
  removeAccount,
  addUserCategoryColor,
  addSubInfoToUser,
  getUserInfo,
};
