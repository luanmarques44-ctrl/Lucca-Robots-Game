import {sideQuests} from '../data/side-quests';
import {beaconIds} from '../data/lair-missions';
import { z } from 'zod';

const robot = z.enum(['ostronauti','senhorTempo','magico','espinhoso','martelaca','lancaChamas','cabecaDura']);
export type ClassId = z.infer<typeof robot>;
export const qualities = ['auto','high','medium','low','battery'] as const;
export type Quality = typeof qualities[number];
const count = z.number().int().nonnegative().safe();
const item = z.object({
  uid:z.string().min(1), slot:z.enum(['arma','armadura']), name:z.string(), rarity:z.string(),
  rarityColor:count, rarityHex:z.string(), plus:count, atk:count, def:count, lvl:count,
});
export type Item = z.infer<typeof item>;
const position = z.object({x:z.number().min(-80).max(80), y:z.number().min(0).max(32), z:z.number().min(-80).max(80)});
const world = z.object({
  scene:z.enum(['plaza','arena']), stage:z.enum(['arrival','cell','return','lit']),
  plaza:position.extend({x:z.number().min(-450).max(450),z:z.number().min(-450).max(450),y:z.number().min(-80).max(300)}), arena:position,
  explored:z.array(z.string().regex(/^[0-8]$/)).default(['4']), portals:z.array(count.max(8)).default([4]),
  pin:count.max(8).default(1), returned:z.boolean().default(false),
  portRings:count.max(3).default(0),
  lairBeacons:z.array(z.enum(beaconIds)).max(beaconIds.length).default([]),
  lavaChestOpened:z.boolean().default(false),
  guidesMet:z.array(z.string().min(1).max(64)).optional(),
  wildFallsSeen:z.boolean().default(false),
  sideQuests:z.object({ponte:count.max(3),torre:count.max(3),cascata:count.max(3).default(0)}).default({ponte:0,torre:0,cascata:0}),
  tower:z.object({stage:z.enum(["offer","collect","turnIn","chest","done"]),gears:z.array(count.max(2)).max(3)}).default({stage:"offer",gears:[]}),
}).transform(progress=>{
  // Old profiles recorded quest steps, including steps that required speaking to a guide.
  // Travelling past a guide or beating the local boss alone does not imply a conversation.
  const confirmed = progress.guidesMet ?? [
    ...(progress.stage!=='arrival'?['lumi']:[]),
    ...(progress.tower.stage!=='offer'?['tico']:[]),
    ...sideQuests.filter(task=>progress.sideQuests[task.id]>0).map(task=>task.guide.id),
  ];
  return {...progress,guidesMet:[...new Set(confirmed)]};
});
const spawn = () => ({x:0,y:0,z:14});
const newWorld = (): z.infer<typeof world> => world.parse({scene:'plaza',stage:'arrival',plaza:spawn(),arena:spawn()});
const schema = z.object({
  schemaVersion:z.literal(3), userId:z.string(), nickname:z.string().max(20), isGuest:z.boolean(), provider:z.string(),
  createdAt:count, lastSavedAt:count, level:count.min(1), xp:count, coins:count, gems:count, energy:count,
  coopRewards:z.array(z.string().uuid()).default([]),
  selectedRobot:robot, unlockedRobots:z.array(robot), inventory:z.array(item),
  equipped:z.object({arma:item.nullable(),armadura:item.nullable()}),
  missions:z.object({currentIdx:count, completed:z.array(z.string()), kills:count, items:count, visited:z.array(z.string())}),
  currentZone:z.string(), bossProgress:z.object({defeatedIdx:z.number().int().min(-1).max(4),regional:z.array(count.max(4)).max(5).default([])}),
  world, quality:z.enum(qualities),
});
export type Profile = z.infer<typeof schema>;
export type SavedRun = Pick<Profile, 'coins'|'level'|'xp'|'inventory'|'equipped'|'bossProgress'|'world'|'missions'|'currentZone'>;

export function newProfile(): Profile {
  const now = Date.now();
  return {schemaVersion:3,userId:'guest_'+crypto.randomUUID(),nickname:'Lucca',isGuest:true,provider:'guest',
    createdAt:now,lastSavedAt:now,level:1,xp:0,coins:0,gems:5,energy:30,coopRewards:[],selectedRobot:'ostronauti',
    unlockedRobots:[...robot.options],inventory:[],equipped:{arma:null,armadura:null},
    missions:{currentIdx:0,completed:[],kills:0,items:0,visited:['centro']},currentZone:'centro',
    bossProgress:{defeatedIdx:-1,regional:[]},world:newWorld(),quality:'auto'};
}

export function parseProfile(raw: unknown): Profile {
  const version = z.object({schemaVersion:z.number().int().optional()}).parse(raw).schemaVersion ?? 1;
  if (version > 3) throw new Error('Este progresso precisa de uma versão mais recente do jogo.');
  if (version === 3) return schema.parse(raw);
  if (version === 2) return schema.parse({...raw as object,schemaVersion:3});
  // Fill only fields that did not exist in the older save format.
  const old = z.object({missions:z.object({currentIdx:count,completed:z.array(z.string())}).optional()}).passthrough().parse(raw);
  if (!('userId' in old || 'level' in old || 'inventory' in old)) throw new Error('Perfil antigo inválido.');
  return schema.parse({...newProfile(),...old,schemaVersion:3,world:newWorld(),quality:'auto',
    missions:{currentIdx:0,completed:[],...old.missions,kills:0,items:0,visited:['centro']}});
}

function checksum(bytes: Uint8Array) {
  let hash = 2166136261;
  for (const value of bytes) hash = Math.imul(hash ^ value, 16777619);
  return (hash >>> 0).toString(16).padStart(8,'0');
}
export function exportCode(profile: Profile) {
  const bytes = new TextEncoder().encode(JSON.stringify(profile));
  const binary = Array.from(bytes, byte => String.fromCharCode(byte)).join('');
  return 'RDL3.' + checksum(bytes) + '.' + btoa(binary);
}
export function importCode(input: string) {
  const code = input.replace(/\s/g,'');
  const parts = code.split('.');
  if (code.length > 4_000_000 || parts.length !== 3 || !['RDL2','RDL3'].includes(parts[0])) throw new Error('Código inválido.');
  const bytes = Uint8Array.from(atob(parts[2]), char=>char.charCodeAt(0));
  if (checksum(bytes) !== parts[1]) throw new Error('Código incompleto.');
  return parseProfile(JSON.parse(new TextDecoder().decode(bytes)));
}

const STORE = 'profiles';
let database: Promise<IDBDatabase> | undefined;
let revision = 0;
function openDatabase() {
  if (!database) database = new Promise<IDBDatabase>((resolve,reject)=>{
    const req = indexedDB.open('robos-do-lucca',1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('Feche a outra aba do jogo e tente novamente.'));
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => { db.close(); database = undefined; };
      resolve(db);
    };
  }).catch((error)=>{database=undefined; throw error;});
  return database;
}

interface RecordData { revision:number; profile:Profile; }
async function readRecord(key: string) {
  const db = await openDatabase();
  return new Promise<RecordData | undefined>((resolve,reject)=>{
    const req = db.transaction(STORE).objectStore(STORE).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// A transaction either commits both the backup and active profile, or neither.
async function write(profile: Profile, preserveBackup = false) {
  const db = await openDatabase();
  return new Promise<void>((resolve,reject)=>{
    const tx = db.transaction(STORE,'readwrite');
    const store = tx.objectStore(STORE);
    const req = store.get('active');
    let conflict = false;
    req.onsuccess = () => {
      const previous: RecordData | undefined = req.result;
      if ((previous?.revision ?? 0) !== revision) {
        conflict = true;
        tx.abort();
        return;
      }
      if (previous && !preserveBackup) store.put(previous,'backup');
      store.put({revision:revision+1,profile},'active');
    };
    tx.oncomplete = () => {revision++;resolve();};
    tx.onabort = () => reject(conflict ? new Error('Outra aba salvou uma partida. Reabra o jogo para continuar a partir dela.') : tx.error);
  });
}
let writes: Promise<void> = Promise.resolve();
export function saveProfile(profile: Profile) {
  const result = writes.then(()=>write(profile));
  writes = result.catch(()=>{});
  return result;
}
export async function loadProfile(): Promise<Profile> {
  const active = await readRecord('active');
  revision = active?.revision ?? 0;
  if (active) {
    try { return parseProfile(active.profile); }
    catch (error) {
      if (active.profile?.schemaVersion > 3) throw error;
      const previous = await readRecord('backup');
      if (!previous) throw error;
      const restored = parseProfile(previous.profile);
      await write(restored,true);
      return restored;
    }
  }
  const legacy = localStorage.getItem('rdl:profile:active');
  const profile = legacy === null ? newProfile() : parseProfile(JSON.parse(legacy));
  await saveProfile(profile);
  const stored = await readRecord('active');
  if (!stored || JSON.stringify(parseProfile(stored.profile)) !== JSON.stringify(parseProfile(profile))) {
    throw new Error('O progresso antigo foi preservado. Tente abrir o jogo novamente.');
  }
  return profile;
}
