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
    // Using a reliable sample video URL
    source: 'https://www.w3schools.com/html/mov_bbb.mp4',
    title: 'F8 2017 Keynote Highlights',
    description: 'Mark Zuckerberg discusses the future of community building and augmented reality at F8 2017.',
    image: 'https://www.facebook.com/images/fb_icon_325x325.png', 
    year: 2017,
    length: '0:10',
    tags: ['Keynote', 'AR'],
    featured: true,
  },
  {
    id: 'v2',
    source: 'https://www.w3schools.com/html/movie.mp4',
    title: 'React Native for OpenHarmony Deep Dive',
    description: 'A deep dive into how we ported the complex F8 application to the OpenHarmony ecosystem.',
    image: 'https://reactnative.dev/img/header_logo.svg',
    year: 2024,
    length: '0:12',
    tags: ['Engineering', 'RNOH'],
  }
];

export default function videos(state: Video[] = INITIAL_STATE, action: any): Video[] {
  return state;
}
