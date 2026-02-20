/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import { Action } from "../actions/types";

export type Speaker = {
  id: string;
  bio: string;
  name: string;
  pic: string;
  title: string;
};

export type Session = {
  id: string;
  day: number;
  allDay: boolean;
  title: string;
  description: string;
  hasDetails: boolean;
  slug: string;
  speakers: Array<Speaker>;
  onMySchedule: boolean;
  tags: Array<string>;
  startTime: number;
  endTime: number;
  map: string | null;
  location: string | null;
};

export type State = Array<Session>;

function sessions(state: State = [], action: Action): State {
  if (action.type === "LOADED_SESSIONS") {
    return action.list as State;
  }
  if (action.type === "SESSION_ADDED") {
    return state.map((s) => 
      s.id === action.id ? { ...s, onMySchedule: true } : s
    );
  }
  if (action.type === "SESSION_REMOVED") {
    return state.map((s) => 
      s.id === action.id ? { ...s, onMySchedule: false } : s
    );
  }
  return state;
}

export default sessions;
