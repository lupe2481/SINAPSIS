// Animation timing only. No generated identities.
export function advanceMotionClock(time,elapsed,paused,selected){return paused||selected?time:time+elapsed*.2}
