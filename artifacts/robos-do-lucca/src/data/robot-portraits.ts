import type { ClassId } from '../lib/profile';

const portraits = import.meta.glob<string>('../assets/portraits/*-frente.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function robotPortraitUrl(id: ClassId) {
  return portraits[`../assets/portraits/${id}-frente.webp`];
}
