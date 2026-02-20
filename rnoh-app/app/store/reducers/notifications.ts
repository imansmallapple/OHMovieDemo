/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type Notification = {
  id: string;
  url?: string;
  urlTitle?: string;
  text: string;
  time: number;
  image?: string;
};

export type NotificationsState = {
  server: Notification[];
  push: Notification[];
  enabled: boolean | null;
  seen: { [id: string]: boolean };
};

const INITIAL_STATE: NotificationsState = {
  server: [
    {
      id: '1',
      text: 'Welcome to F8 2017! We are excited to have you here in San Jose.',
      time: new Date('2017-04-18T09:00:00').getTime(),
    },
    {
      id: '2',
      text: 'The WiFi network is "F8-2017" and the password is "facebook".',
      time: new Date('2017-04-18T10:30:00').getTime(),
    },
    {
      id: '3',
      text: 'How was the Keynote? Please take a moment to rate it.',
      time: new Date('2017-04-18T12:00:00').getTime(),
      urlTitle: 'Rate session',
      url: 'f8://rate/keynote'
    }
  ],
  push: [],
  enabled: true,
  seen: {}
};

export default function notifications(
  state: NotificationsState = INITIAL_STATE,
  action: any
): NotificationsState {
  switch (action.type) {
    case "LOGGED_OUT":
      return { ...state, seen: {} };
    default:
      return state;
  }
}
