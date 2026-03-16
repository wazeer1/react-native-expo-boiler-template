import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState } from './rootReducer';
import { store, AppDispatch } from './index';

// Type AppDispatch correctly from index to avoid circular dependencies
export type DispatchFunc = typeof store.dispatch;

export const useAppDispatch: () => DispatchFunc = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
