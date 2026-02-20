/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type Map = {
  id: string;
  name: string;
  url: string; // Changed back to string
  width: number;
  height: number;
};

const INITIAL_STATE: Map[] = [
  {
    id: '1',
    name: 'Street Level',
    url: 'asset://app/images/maps/map-street.png',
    width: 375,
    height: 500,
  },
  {
    id: '2',
    name: 'Upper Level',
    url: 'asset://app/images/maps/map-upper.png',
    width: 375,
    height: 500,
  }
];

export default function maps(state: Map[] = INITIAL_STATE, action: any): Map[] {
  return state;
}
