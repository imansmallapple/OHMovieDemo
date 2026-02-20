import { Action } from "../actions/types";

export type State = {
  isLoggedIn: boolean;
  hasSkippedLogin: boolean;
  sharedSchedule: boolean | null;
  id: string | null;
  name: string | null;
};

const initialState: State = {
  isLoggedIn: false,
  hasSkippedLogin: false,
  sharedSchedule: null,
  id: null,
  name: null,
};

function user(state: State = initialState, action: Action): State {
  if (action.type === "LOGGED_IN") {
    let { id, name, sharedSchedule } = action.data;
    if (sharedSchedule === undefined) {
      sharedSchedule = null;
    }
    return {
      isLoggedIn: true,
      hasSkippedLogin: false,
      sharedSchedule: sharedSchedule ?? null,
      id,
      name,
    };
  }
  if (action.type === "SKIPPED_LOGIN") {
    return {
      ...initialState,
      hasSkippedLogin: true,
    };
  }
  if (action.type === "LOGGED_OUT") {
    return initialState;
  }
  if (action.type === "SET_SHARING") {
    return {
      ...state,
      sharedSchedule: action.enabled,
    };
  }
  if (action.type === "RESET_NUXES") {
    return { ...state, sharedSchedule: null };
  }
  return state;
}

export default user;
