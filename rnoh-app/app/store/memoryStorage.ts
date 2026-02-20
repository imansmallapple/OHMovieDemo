// Memory storage implementation to bypass NativeModule dependencies on OpenHarmony during dev
const storage: { [key: string]: string } = {};

const memoryStorage = {
  getItem: (key: string): Promise<string | null> => {
    return Promise.resolve(storage[key] || null);
  },
  setItem: (key: string, value: string): Promise<void> => {
    storage[key] = value;
    return Promise.resolve();
  },
  removeItem: (key: string): Promise<void> => {
    delete storage[key];
    return Promise.resolve();
  },
};

export default memoryStorage;
