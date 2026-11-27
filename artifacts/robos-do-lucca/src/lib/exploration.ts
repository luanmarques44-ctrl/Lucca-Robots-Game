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

const towerRoad = [[-300,0],[-235,0],[-190,-12],[-150,-6],[-110,12],[-70,14],[-35,6],[-15,4],[-8,4.9],[-4,6],[0,5]];

export function towerRoadX(z:number) {
  for (let i=1;i<towerRoad.length;i++) {
    const [az,ax]=towerRoad[i-1], [bz,bx]=towerRoad[i];
    if (z<=bz) return ax+(bx-ax)*Math.max(0,Math.min(1,(z-az)/(bz-az)));
  }
  return 5;
}
