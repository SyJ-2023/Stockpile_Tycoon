
import type { LucideIcon } from 'lucide-react';

export type AssetType = 'Click' | 'Idle' | 'Hybrid';
export type AssetCategory = 'Finance' | 'Technology' | 'Infrastructure' | 'Corporate' | 'Agriculture' | 'Commodity' | 'Real Estate' | 'Healthcare';
export type SectorName = 'Finance' | 'Technology' | 'Agriculture' | 'Corporate' | 'Real Estate' | 'Healthcare';

export type PrestigeUpgradeId = 'initialPrestige' | 'initialMoney' | 'globalMultiplier' | 'xpMultiplier';

export interface PrestigeUpgrade {
  id: PrestigeUpgradeId;
  name: string;
  description: string;
  baseCost: number;
  costMultiplier: number;
  level: number;
  effect: (level: number) => number;
  effectDescription: (effect: number) => string;
}

export interface AssetLevel {
  level: number;
  name: string;
  abbreviation: string;
  cost: number;
  dpc_bonus: number;
  dps_bonus: number;
}
export interface AssetDef {
  baseName: string;
  type: AssetType;
  icon: React.FC<React.SVGProps<SVGSVGElement>> | LucideIcon;
  unlockSectorLevel: number;
  category: AssetCategory;
  levels: AssetLevel[];
}

export interface Sector {
  name: SectorName;
  icon: LucideIcon;
  assets: AssetDef[];
  isStartingSector: boolean;
}

export interface Asset {
  id: string; // unique instance id
  baseName: string;
  level: number;
}

export interface NewsEvent {
  id: string;
  headline: string;
  effect: 'Bull Market' | 'Crash' | 'Volatility';
  targetCategory: AssetCategory | 'All';
  dpcMultiplier: number;
  dpsMultiplier: number;
}

export type BlessingType = 'extraSector' | 'permanentAsset';

export interface Blessing {
  type: BlessingType;
  title: string;
  description: string;
  apply: (initialState: GameState) => GameState;
}

export interface GameState {
  money: number;
  dpc: number;
  dps: number;
  prestigePoints: number;
  prestigeCost: number;
  grid: (Asset | null)[];
  marketEvent: NewsEvent | null;
  unlockedSectors: SectorName[];
  initialSector: SectorName;
  isSectorMapOpen: boolean;
  prestigeUpgrades: Record<PrestigeUpgradeId, number>;
  sectorLevels: Record<SectorName, number>;
  sectorExperience: Record<SectorName, number>;
  activeBlessing: Blessing | null;
}

export interface GameContextType extends GameState {
  handleDrop: (sourceIndex: number, targetIndex: number) => void;
  buyAsset: (assetDef: AssetDef) => void;
  handleClick: () => void;
  resetGame: () => void;
  prestigeReset: (blessing?: Blessing) => void;
  unlockSector: (sectorName: SectorName) => void;
  toggleSectorMap: () => void;
  getCurrentSectorUnlockCost: () => number;
  calculatePrestigePointsToGain: (currentMoney: number) => number;
  buyPrestigeUpgrade: (upgradeId: PrestigeUpgradeId) => void;
  getXPForNextLevel: (level: number) => number;
  getAssetCost: (assetDef: AssetDef) => number;
}
