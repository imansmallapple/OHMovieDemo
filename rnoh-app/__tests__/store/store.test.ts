import { store } from '../../app/store';

describe('store configuration', () => {
  it('should initialize with the correct default state', () => {
    const state = store.getState();
    expect(state.user).toBeDefined();
    expect(state.config).toBeDefined();
    expect(state.user.isLoggedIn).toBe(false);
  });

  it('should handle state updates via dispatch', () => {
    store.dispatch({
      type: 'LOGGED_IN',
      data: { id: '456', name: 'Store Test', sharedSchedule: false },
    });
    
    const state = store.getState();
    expect(state.user.isLoggedIn).toBe(true);
    expect(state.user.name).toBe('Store Test');
  });
});
