/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type Tab = 'schedule' | 'my-f8' | 'videos' | 'map' | 'info';

export type NavigationState = {
  tab: Tab;
  day: number;
};

type Action = 
  | { type: 'SWITCH_TAB'; tab: Tab }
  | { type: 'SWITCH_DAY'; day: number };

const INITIAL_STATE: NavigationState = {
  tab: 'schedule',
  day: 1,
};

export default function navigation(
  state: NavigationState = INITIAL_STATE,
  action: Action
): NavigationState {
  switch (action.type) {
    case "SWITCH_TAB":
      return { ...state, tab: action.tab };
    case "SWITCH_DAY":
      return { ...state, day: action.day };
    default:
      return state;
  }
}
