/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import moment from "moment-timezone";

// Mocking timezone for now, original used env.js
const timezone = "UTC"; 

export function formatTime(unix: number, hideAMPM: boolean = false): string {
  return moment.tz(unix, timezone).format(hideAMPM ? "h:mm" : "h:mma");
}

export function formatDuration(start: number, end: number): string {
  return `${formatTime(start, true)} - ${formatTime(end)}`;
}
