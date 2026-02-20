/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

// Basic replacement for moment-timezone/Intl to ensure compatibility with all RNOH environments
export function formatTime(unix: number, hideAMPM: boolean = false): string {
  const date = new Date(unix);
  
  // Note: Original code used UTC. We'll stick to that using getUTC* methods.
  let hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const ampm = hours >= 12 ? 'pm' : 'am';
  
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  const minutesStr = minutes < 10 ? '0' + minutes : minutes;

  if (hideAMPM) {
    return `${hours}:${minutesStr}`;
  }
  
  return `${hours}:${minutesStr}${ampm}`;
}

export function formatDuration(start: number, end: number): string {
  return `${formatTime(start, true)} - ${formatTime(end)}`;
}
