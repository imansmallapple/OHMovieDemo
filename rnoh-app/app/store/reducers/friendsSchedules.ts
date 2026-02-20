/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type FriendsSchedule = {
  id: string;
  name: string;
  schedule: { [key: string]: boolean };
};

const INITIAL_STATE: FriendsSchedule[] = [
  {
    id: 'f1',
    name: 'Mark',
    schedule: { '1': true, '3': true }
  },
  {
    id: 'f2',
    name: 'Sheryl',
    schedule: { '2': true, '4': true }
  },
  {
    id: 'f3',
    name: 'Mike',
    schedule: { '1': true, '5': true }
  }
];

export default function friendsSchedules(
  state: FriendsSchedule[] = INITIAL_STATE,
  action: any
): FriendsSchedule[] {
  switch (action.type) {
    case "LOGGED_OUT":
      return [];
    default:
      return state;
  }
}
