import {
  ArrowLeft, ArrowUp, Backpack, BookOpen, Bomb, Bot, Building2, Check, CircleAlert, Clock, Coins, Copy, Eclipse, Monitor, Plus,
  Atom, Flame, Gem, HandFist, Hammer, Lock, LogOut, Map, MessageCircle, Mountain, Orbit, PackageOpen, Pause,
  Play, Rocket, Save, Settings, Shield, Skull, Sparkles, Star, Swords, Trash2,
  TrendingDown, Trophy, Volume2, VolumeX, Wind, X, Zap, Leaf, type LucideIcon,
} from 'lucide-react';

const icons = {
  computer: Monitor, copy: Copy, plus: Plus, album: BookOpen, backpack: Backpack, chest: PackageOpen, bomb: Bomb, bot: Bot, robot: Bot, city: Building2, check: Check,
  warning: CircleAlert, clock: Clock, coins: Coins, swirl: Eclipse,
  impact: Atom, flame: Flame, gem: Gem, fist: HandFist, hammer: Hammer,
  lock: Lock, exit: LogOut, map: Map, speech: MessageCircle, mountain: Mountain, orbit: Orbit, pause: Pause,
  play: Play, rocket: Rocket, save: Save, settings: Settings, shield: Shield,
  skull: Skull, dragon: Flame, sparkles: Sparkles, star: Star, swords: Swords,
  trash: Trash2, defeat: TrendingDown, trophy: Trophy, wind: Wind, close: X,
  back: ArrowLeft, bolt: Zap, volume: Volume2, muted: VolumeX, leaf: Leaf, up: ArrowUp, comet: Sparkles,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function GameIcon({ name, size = '1em' }: { name: IconName; size?: number | string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" focusable="false" width={size} height={size} className="game-icon"/>;
}
