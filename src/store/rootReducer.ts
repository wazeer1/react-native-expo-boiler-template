import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  // Add other feature slices here like cart: cartReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
