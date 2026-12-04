const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const n = clamp(value); return n * n * (3 - 2 * n); };
const travel = (start: number, end: number, phase: number) => ease((phase - start) / (end - start));

export function getSidePeekPose(phase: number) {
  return travel(.04, .47, phase) * (1 - travel(1.06, 1.55, phase));
}

export function getWorkspacePose(phase: number) {
  // Finish the centered entrance before docking right. Flatten with the canvas return.
  return travel(2.68, 3.02, phase) * (1 - travel(10.02, 10.9, phase));
}

export function getWorkspaceShift(width: number, height: number, contentWidth = width) {
  const halfWidth = Math.min(1360, width * .94) / 2;
  const halfHeight = Math.min(860, height - 48) / 2;
  const yaw = -11 * Math.PI / 180;
  const pitch = 6 * Math.PI / 180;
  const shear = Math.tan(Math.PI / 180);
  // Project the four corners at the settled .9 scale; match the caption's edge
  // after the entire illustration has been scaled to 75%.
  const right = Math.max(...[-1, 1].flatMap(horizontal => [-1, 1].map(vertical => {
    const x = horizontal * halfWidth * .9;
    const y = vertical * halfHeight * .9 + shear * x;
    const z = Math.sin(pitch) * y;
    const projectedX = Math.cos(yaw) * x + Math.sin(yaw) * z;
    const projectedZ = -Math.sin(yaw) * x + Math.cos(yaw) * z;
    return projectedX * 2200 / (2200 - projectedZ);
  })));
  const margin = Math.max(32, Math.min(88, width * .05));
  return (contentWidth / 2 - margin) / .75 - right;
}
