export function regionAt(x:number,z:number) {
  const axis = (v:number) => Math.min(2,Math.max(0,Math.floor((v+450)/300)));
  return axis(z)*3+axis(x);
}
export function portalPoint(id:number) {
  return {x:id===4?5:(id%3-1)*300, z:(Math.floor(id/3)-1)*300};
}
export function portalAt(x:number,z:number) {
  const id=regionAt(x,z), point=portalPoint(id);
  return (x-point.x)**2+(z-point.z)**2 <= 4**2 ? id : -1;
}
