import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../store/rootReducer';

// Base Selector
const selectAuthState = (state: RootState) => state.auth;

// Memoized Selectors
export const selectIsLoggedIn = createSelector(
  [selectAuthState],
  (auth) => auth.isAuthenticated
);

export const selectCurrentUser = createSelector(
  [selectAuthState],
  (auth) => auth.user
);

export const selectAuthToken = createSelector(
  [selectAuthState],
  (auth) => auth.userToken
);
