/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type FilterState = {
  [topic: string]: boolean;
};

type Action = 
  | { type: 'TOGGLE_FILTER'; topic: string }
  | { type: 'CLEAR_FILTERS' };

const INITIAL_STATE: FilterState = {
  'Keynote': true,
  'Design': true,
  'Developer Tools': true,
  'Ads': true,
  'Mobile': true,
  'VR': true,
};

export default function filter(
  state: FilterState = INITIAL_STATE,
  action: Action
): FilterState {
  switch (action.type) {
    case "TOGGLE_FILTER":
      return { ...state, [action.topic]: !state[action.topic] };

    case "CLEAR_FILTERS":
      const cleared: FilterState = {};
      Object.keys(state).forEach(topic => cleared[topic] = true);
      return cleared;

    default:
      return state;
  }
}
