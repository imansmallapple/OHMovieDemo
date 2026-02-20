import user from '../../app/store/reducers/user';
import { Action } from '../../app/store/actions/types';

describe('user reducer', () => {
  const initialState = {
    isLoggedIn: false,
    hasSkippedLogin: false,
    sharedSchedule: null,
    id: null,
    name: null,
  };

  it('should return the initial state', () => {
    // @ts-ignore
    expect(user(undefined, {})).toEqual(initialState);
  });

  it('should handle LOGGED_IN', () => {
    const action: Action = {
      type: 'LOGGED_IN',
      data: {
        id: '123',
        name: 'Test User',
        sharedSchedule: true,
      },
    };
    expect(user(initialState, action)).toEqual({
      isLoggedIn: true,
      hasSkippedLogin: false,
      sharedSchedule: true,
      id: '123',
      name: 'Test User',
    });
  });

  it('should handle SKIPPED_LOGIN', () => {
    const action: Action = { type: 'SKIPPED_LOGIN' };
    expect(user(initialState, action)).toEqual({
      ...initialState,
      hasSkippedLogin: true,
    });
  });

  it('should handle LOGGED_OUT', () => {
    const loggedInState = {
      isLoggedIn: true,
      hasSkippedLogin: false,
      sharedSchedule: true,
      id: '123',
      name: 'Test User',
    };
    const action: Action = { type: 'LOGGED_OUT' };
    expect(user(loggedInState, action)).toEqual(initialState);
  });
});
