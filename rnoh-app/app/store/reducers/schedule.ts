/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type ScheduleState = {
  [id: string]: boolean;
};

type Action = 
  | { type: 'SESSION_ADDED'; id: string }
  | { type: 'SESSION_REMOVED'; id: string }
  | { type: 'LOGGED_OUT' }
  | { type: 'RESTORED_SCHEDULE'; list: { id: string }[] };

export default function schedule(
  state: ScheduleState = {},
  action: Action
): ScheduleState {
  switch (action.type) {
    case "SESSION_ADDED":
      return { ...state, [action.id]: true };

    case "SESSION_REMOVED":
      const { [action.id]: _, ...rest } = state;
      return rest;

    case "LOGGED_OUT":
      return {};

    case "RESTORED_SCHEDULE":
      const all: ScheduleState = {};
      action.list.forEach((session) => {
        all[session.id] = true;
      });
      return all;
    
    default:
      return state;
  }
}
