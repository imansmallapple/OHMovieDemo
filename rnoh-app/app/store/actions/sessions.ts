/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import { ThunkAction } from "./types";
import { Session } from "../reducers/sessions";

const MOCK_SESSIONS: Session[] = [
  {
    id: '1',
    day: 1,
    allDay: false,
    title: 'Welcome to F8 OpenHarmony',
    description: 'The opening keynote for F8 2026 on OpenHarmony.',
    hasDetails: true,
    slug: 'keynote',
    speakers: [{ id: 's1', name: 'John Doe', title: 'Director', pic: '', bio: '' }],
    onMySchedule: false,
    tags: ['Keynote'],
    startTime: 1771581600000, // Feb 20, 10:00 AM
    endTime: 1771585200000,
    map: null,
    location: 'Hall A',
  },
  {
    id: '2',
    day: 1,
    allDay: false,
    title: 'React Native Harmony Architecture',
    description: 'Deep dive into RNOH internal architecture.',
    hasDetails: true,
    slug: 'rnoh-arch',
    speakers: [{ id: 's2', name: 'Jane Smith', title: 'Lead Engineer', pic: '', bio: '' }],
    onMySchedule: true,
    tags: ['Architecture'],
    startTime: 1771587000000, // Feb 20, 11:30 AM
    endTime: 1771590600000,
    map: null,
    location: 'Room 201',
  },
  {
    id: '3',
    day: 2,
    allDay: false,
    title: 'The Future of Distributed Systems',
    description: 'Exploring OpenHarmony distributed capabilities.',
    hasDetails: true,
    slug: 'distributed',
    speakers: [{ id: 's3', name: 'Dev Guru', title: 'Architect', pic: '', bio: '' }],
    onMySchedule: false,
    tags: ['Future'],
    startTime: 1771668000000, // Feb 21, 10:00 AM
    endTime: 1771671600000,
    map: null,
    location: 'Main Stage',
  }
];

export function loadSessions(): ThunkAction {
  return (dispatch) => {
    // In a real app, this would be a fetch call
    dispatch({
      type: "LOADED_SESSIONS",
      list: MOCK_SESSIONS,
    });
  };
}
