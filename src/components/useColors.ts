import { palette } from '../theme/theme';
import { useMusicStore } from '../store/useMusicStore';
export const useColors=()=>palette[useMusicStore(s=>s.theme)];
