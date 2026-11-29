export const patrolColors = [0xaa5533,0x6644aa,0xaa4422,0x44aa66,0x8866aa,0xcc4422,0x4488cc];

export type PatrolPoint = {x:number;z:number;tint:number;guard?:boolean;coopOnly?:boolean};

export function portalPoint(region:number) {
  return {x:region===4?5:(region%3-1)*300,z:(Math.floor(region/3)-1)*300};
}

const patrols:PatrolPoint[] = [
  {x:11,z:-51,tint:patrolColors[2]}, {x:27,z:-64,tint:patrolColors[0],guard:true},
  {x:-21,z:-103,tint:patrolColors[0]}, {x:25,z:-141,tint:patrolColors[1],guard:true},
  {x:-12,z:-213,tint:patrolColors[6]}, {x:10,z:-262,tint:patrolColors[1]},
];
for(let region=0;region<9;region++){
  const {x,z}=portalPoint(region);
  const color=(offset:number)=>patrolColors[(region+offset)%patrolColors.length];
  patrols.push(
    {x:x+18,z:z+14,tint:color(0),coopOnly:region===4},
    {x:x-20,z:z-19,tint:color(3),coopOnly:region===4},
    {x:x-29,z:z+23,tint:color(4),guard:true,coopOnly:region===4},
  );
}
export const patrolPoints:readonly PatrolPoint[]=patrols;
