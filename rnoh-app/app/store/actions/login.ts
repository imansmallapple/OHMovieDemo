import { Action, ThunkAction } from "./types";

export function skipLogin(): Action {
  return {
    type: "SKIPPED_LOGIN",
  };
}

export function logIn(id: string, name: string): Action {
  return {
    type: "LOGGED_IN",
    data: {
      id,
      name,
      sharedSchedule: null,
    },
  };
}

export function logOut(): Action {
  return {
    type: "LOGGED_OUT",
  };
}
