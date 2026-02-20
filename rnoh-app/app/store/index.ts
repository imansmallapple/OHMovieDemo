import { createStore, applyMiddleware, Store } from 'redux';
import thunk from 'redux-thunk';
import { persistStore, persistReducer } from 'redux-persist';
import memoryStorage from './memoryStorage';
import rootReducer from './reducers';

const persistConfig = {
  key: 'root',
  storage: memoryStorage,
  whitelist: ['user', 'schedule', 'filter', 'notifications', 'navigation', 'friendsSchedules']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store: Store = createStore(
  persistedReducer,
  applyMiddleware(thunk)
);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
