/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

export type Video = {
  id: string;
  source: string;
  title: string;
  description: string;
  image: string;
  year: number;
  length: string;
  tags: string[];
  shareURL?: string;
  featured?: boolean;
};

const INITIAL_STATE: Video[] = [
  {
    id: 'v1',
    source: 'https://s3-us-west-2.amazonaws.com/f8-dev/test_video_2.mp4',
    title: 'F8 2017 Keynote - Day 1',
    description: 'Mark Zuckerberg and other Facebook leaders share the vision for building community and bringing the world closer together.',
    image: 'asset://assets/app/images/openharmony-logo.png', // Using placeholder
    year: 2017,
    length: '1:45:30',
    tags: ['Keynote', 'Facebook'],
    featured: true,
  },
  {
    id: 'v2',
    source: 'https://s3-us-west-2.amazonaws.com/f8-dev/test_video_2.mp4',
    title: 'React Native for OpenHarmony',
    description: 'Learn how to port existing React Native apps to the OpenHarmony ecosystem with high performance.',
    image: 'asset://assets/app/images/reactnative-logo.png', // Using placeholder
    year: 2024,
    length: '45:12',
    tags: ['Engineering', 'RNOH'],
  }
];

export default function videos(state: Video[] = INITIAL_STATE, action: any): Video[] {
  return state;
}
