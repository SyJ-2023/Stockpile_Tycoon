
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { GameState, GameContextType, Asset, AssetDef, NewsEvent, Sector, SectorName, PrestigeUpgradeId, Blessing } from '@/lib/types';
import { ASSET_DEFINITIONS, getAssetDetails, MOCK_NEWS, SECTORS, INITIAL_SECTOR_UNLOCK_COST, SECTOR_UNLOCK_COST_MULTIPLIER, PRESTIGE_UPGRADES } from '@/lib/game-data';
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from './language-context';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const SAVE_KEY = 'stockpileTycoonSave';

const INITIAL_MONEY = 10;
const INITIAL_PRESTIGE_COST = 1000000;
const PRESTIGE_COST_MULTIPLIER = 10;
const XP_PER_LEVEL_BASE = 100;
const XP_PER_LEVEL_MULTIPLIER = 1.5;
const XP_SECTOR_COUNT_MULTIPLIER = 1.5; // Each new sector makes leveling up 50% harder
const ASSET_COST_SECTOR_COUNT_MULTIPLIER = 1.75; // Each new sector makes assets 75% more expensive


const getInitialSector = (): SectorName => {
    if (typeof window !== 'undefined') {
        const savedSector = localStorage.getItem('initialSector') as SectorName;
        if (savedSector && SECTORS.some(s => s.name === savedSector)) {
            return savedSector;
        }
    }
    return 'Finance'; 
};

const getInitialState = (): GameState => {
  const initialSector = getInitialSector();
  const initialUpgrades = {
    initialPrestige: 0,
    initialMoney: 0,
    globalMultiplier: 0,
    xpMultiplier: 0,
  };

  const initialMoneyUpgrade = PRESTIGE_UPGRADES.initialMoney;
  const startingMoney = initialMoneyUpgrade.effect(initialUpgrades.initialMoney);

  const initialSectorLevels = SECTORS.reduce((acc, sector) => {
    acc[sector.name] = 1;
    return acc;
    }, {} as Record<SectorName, number>);
    
  const initialSectorExperience = SECTORS.reduce((acc, sector) => {
    acc[sector.name] = 0;
    return acc;
  }, {} as Record<SectorName, number>);


  return {
    money: startingMoney > 0 ? startingMoney : INITIAL_MONEY,
    dpc: 1,
    dps: 0,
    prestigePoints: 0,
    prestigeCost: INITIAL_PRESTIGE_COST,
    grid: Array(49).fill(null),
    marketEvent: null,
    unlockedSectors: [initialSector],
    initialSector: initialSector,
    isSectorMapOpen: false,
    prestigeUpgrades: initialUpgrades,
    sectorLevels: initialSectorLevels,
    sectorExperience: initialSectorExperience,
    activeBlessing: null,
  }
};


export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    if (typeof window === 'undefined') {
      return getInitialState();
    }
    try {
      const savedGame = localStorage.getItem(SAVE_KEY);
      if (savedGame) {
        const parsedState = JSON.parse(savedGame) as GameState;
        if (parsedState.grid.length !== 49) {
          const newGrid = Array(49).fill(null);
          parsedState.grid.slice(0, 49).forEach((asset, i) => {
            newGrid[i] = asset;
          });
          parsedState.grid = newGrid;
        }

        parsedState.isSectorMapOpen = false;
        parsedState.initialSector = parsedState.initialSector || getInitialSector();
        
        // Ensure new state properties exist
        parsedState.sectorLevels = parsedState.sectorLevels || getInitialState().sectorLevels;
        parsedState.sectorExperience = parsedState.sectorExperience || getInitialState().sectorExperience;
        parsedState.prestigeUpgrades = parsedState.prestigeUpgrades || getInitialState().prestigeUpgrades;
        if (!('xpMultiplier' in parsedState.prestigeUpgrades)) {
          parsedState.prestigeUpgrades.xpMultiplier = 0;
        }

        return parsedState;
      }
    } catch (error) {
      console.error("Failed to load saved game:", error);
      localStorage.removeItem(SAVE_KEY);
    }
    return getInitialState();
  });
  
  const { toast } = useToast();
  const { t } = useLanguage();

  const calculateStats = useCallback((grid: (Asset | null)[], prestigePoints: number, marketEvent: NewsEvent | null, prestigeUpgrades: GameState['prestigeUpgrades'], unlockedSectors: SectorName[]) => {
    let baseDpc = 1;
    let baseDps = 0;

    grid.forEach(asset => {
        if (asset) {
            const details = getAssetDetails(asset.baseName, asset.level);
            if (details) {
                let dpc_bonus = details.dpc_bonus;
                let dps_bonus = details.dps_bonus;

                if (marketEvent && (marketEvent.targetCategory === 'All' || marketEvent.targetCategory === details.category)) {
                    dpc_bonus *= marketEvent.dpcMultiplier;
                    dps_bonus *= marketEvent.dpsMultiplier;
                }
                baseDpc += dpc_bonus;
                baseDps += dps_bonus;
            }
        }
    });

    const prestigeMultiplier = 1 + prestigePoints * 0.1;
    const globalUpgrade = PRESTIGE_UPGRADES.globalMultiplier;
    const globalMultiplier = globalUpgrade.effect(prestigeUpgrades.globalMultiplier);
    
    // New: Add a global bonus for each unlocked sector after the first one.
    const unlockedSectorBonus = 1 + (unlockedSectors.length - 1) * 0.15;


    return {
        dpc: baseDpc * prestigeMultiplier * globalMultiplier * unlockedSectorBonus,
        dps: baseDps * prestigeMultiplier * globalMultiplier * unlockedSectorBonus,
    };
  }, []);

  const getXPForNextLevel = useCallback((level: number) => {
    const sectorCount = state.unlockedSectors.length;
    const difficultyMultiplier = Math.pow(XP_SECTOR_COUNT_MULTIPLIER, sectorCount - 1);
    return Math.floor(XP_PER_LEVEL_BASE * Math.pow(XP_PER_LEVEL_MULTIPLIER, level - 1) * difficultyMultiplier);
  }, [state.unlockedSectors.length]);

  // Recalculate stats whenever dependencies change
  useEffect(() => {
    const { dpc, dps } = calculateStats(state.grid, state.prestigePoints, state.marketEvent, state.prestigeUpgrades, state.unlockedSectors);
    setState(prevState => {
        // Prevent feedback loop if stats are already correct
        if (prevState.dpc === dpc && prevState.dps === dps) {
            return prevState;
        }
        return { ...prevState, dpc, dps };
    });
  }, [state.grid, state.prestigePoints, state.marketEvent, state.prestigeUpgrades, state.unlockedSectors, calculateStats]);


  // Main Game Loop (DPS and Events)
  useEffect(() => {
    const gameLoop = setInterval(() => {
      setState(prevState => ({
        ...prevState,
        money: prevState.money + prevState.dps / 10,
      }));
    }, 100);
    
    const eventInterval = setInterval(() => {
        const isEventActive = state.marketEvent !== null;
        if (isEventActive) {
            setState(prevState => ({ ...prevState, marketEvent: null }));
        } else {
            const randomEvent = MOCK_NEWS[Math.floor(Math.random() * MOCK_NEWS.length)];
            setState(prevState => ({ ...prevState, marketEvent: randomEvent }));
        }
    }, 15000); 

    return () => {
        clearInterval(gameLoop)
        clearInterval(eventInterval)
    };
  }, [state.dps, state.marketEvent]);
  
  // Save game state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save game:", error);
    }
  }, [state]);


  const handleClick = useCallback(() => {
    setState(prevState => ({
      ...prevState,
      money: prevState.money + prevState.dpc,
    }));
  }, []);

  const addSectorXP = useCallback((sectorName: SectorName, xp: number) => {
    const xpUpgrade = PRESTIGE_UPGRADES.xpMultiplier;
    const xpMultiplier = xpUpgrade.effect(state.prestigeUpgrades.xpMultiplier);
    const finalXp = xp * xpMultiplier;

    setState(prevState => {
      const newExp = (prevState.sectorExperience[sectorName] || 0) + finalXp;
      let currentLevel = prevState.sectorLevels[sectorName] || 1;
      let xpForNext = getXPForNextLevel(currentLevel);
      let remainingExp = newExp;

      while (remainingExp >= xpForNext) {
        remainingExp -= xpForNext;
        currentLevel++;
        xpForNext = getXPForNextLevel(currentLevel);
        toast({
          title: "Sector Level Up!",
          description: `${t(`sectors.${sectorName}.name`)} is now level ${currentLevel}!`,
        });
      }

      return {
        ...prevState,
        sectorLevels: {
          ...prevState.sectorLevels,
          [sectorName]: currentLevel,
        },
        sectorExperience: {
          ...prevState.sectorExperience,
          [sectorName]: remainingExp,
        }
      }
    });
  }, [state.prestigeUpgrades.xpMultiplier, getXPForNextLevel, t, toast]);

  const getAssetCost = useCallback((assetDef: AssetDef) => {
    const level1Asset = assetDef.levels[0];
    const sectorCount = state.unlockedSectors.length;
    const costMultiplier = Math.pow(ASSET_COST_SECTOR_COUNT_MULTIPLIER, sectorCount - 1);
    return level1Asset.cost * costMultiplier;
  }, [state.unlockedSectors.length]);

  const buyAsset = useCallback((assetDef: AssetDef) => {
    const finalCost = getAssetCost(assetDef);

    if (state.money >= finalCost) {
      const firstEmptyIndex = state.grid.findIndex(tile => tile === null);
      if (firstEmptyIndex !== -1) {
        const newGrid = [...state.grid];
        newGrid[firstEmptyIndex] = {
          id: `asset_${Date.now()}_${Math.random()}`,
          baseName: assetDef.baseName,
          level: 1,
        };
        const newMoney = state.money - finalCost;
        setState(prevState => ({
          ...prevState,
          money: newMoney,
          grid: newGrid,
        }));
      } else {
        toast({ title: t('gridFullTitle'), description: t('gridFullDescription'), variant: 'destructive' });
      }
    } else {
        toast({ title: t('notEnoughMoneyTitle'), description: t('notEnoughMoneyDescription'), variant: 'destructive' });
    }
  }, [state.money, state.grid, toast, t, getAssetCost]);

  const handleDrop = useCallback((sourceIndex: number, targetIndex: number) => {
    const { grid } = state;
    const sourceAsset = grid[sourceIndex];
    const targetAsset = grid[targetIndex];

    if (!sourceAsset) return;

    // Case 1: Dropping on an empty tile (moving)
    if (!targetAsset) {
      const newGrid = [...grid];
      newGrid[targetIndex] = sourceAsset;
      newGrid[sourceIndex] = null;
      setState(prevState => ({ ...prevState, grid: newGrid }));
      return;
    }

    // Case 2: Dropping on another asset (merging)
    if (sourceAsset && targetAsset && sourceAsset.baseName === targetAsset.baseName && sourceAsset.level === targetAsset.level) {
      const assetDef = ASSET_DEFINITIONS[sourceAsset.baseName];
      if (assetDef && sourceAsset.level < assetDef.levels.length) {
        const newGrid = [...grid];
        const newLevel = sourceAsset.level + 1;
        newGrid[targetIndex] = { ...sourceAsset, level: newLevel };
        newGrid[sourceIndex] = null;
        
        const xpGained = Math.floor(Math.pow(newLevel, 2) * 10);
        const sector = SECTORS.find(s => s.assets.some(a => a.baseName === sourceAsset.baseName));
        if(sector) {
          addSectorXP(sector.name, xpGained);
        }
        
        setState(prevState => ({
          ...prevState,
          grid: newGrid,
        }));
        const newAssetDetails = getAssetDetails(sourceAsset.baseName, newLevel);
        toast({ 
            title: t('assetMergedTitle'), 
            description: t('assetMergedDescription', {
                name: t(`assets.${sourceAsset.baseName}.baseName`), 
                level: sourceAsset.level, 
                newLevel: newAssetDetails?.level ?? newLevel
            }) 
        });
      } else {
        toast({ title: t('maxLevelTitle'), description: t('maxLevelDescription'), variant: 'destructive' });
      }
    }
    // If merge is not possible, do nothing (asset will snap back)
  }, [state, toast, t, addSectorXP]);

  const resetGame = useCallback((prestigePoints: number = 0, prestigeCost: number = INITIAL_PRESTIGE_COST) => {
    localStorage.removeItem(SAVE_KEY);
    const initialState = getInitialState();
    setState({
      ...initialState,
      prestigePoints,
      prestigeCost,
    });
  }, []);
  
  const calculatePrestigePointsToGain = useCallback((currentMoney: number): number => {
    if (currentMoney < state.prestigeCost) return 0;
    const basePoints = Math.floor(Math.log10(currentMoney / state.prestigeCost) + 1);
    
    const initialPrestigeUpgrade = PRESTIGE_UPGRADES.initialPrestige;
    const bonusPoints = initialPrestigeUpgrade.effect(state.prestigeUpgrades.initialPrestige);

    return basePoints + bonusPoints;
  }, [state.prestigeUpgrades.initialPrestige, state.prestigeCost]);

  const prestigeReset = useCallback((blessing?: Blessing) => {
    if (state.money < state.prestigeCost) {
      toast({ title: t('notEnoughMoneyTitle'), description: t('notEnoughMoneyForPrestige', { cost: state.prestigeCost.toLocaleString() }), variant: 'destructive' });
      return;
    }

    const newPointsEarned = calculatePrestigePointsToGain(state.money);
    const newTotalPrestigePoints = state.prestigePoints + newPointsEarned;
    const newPrestigeCost = state.prestigeCost * PRESTIGE_COST_MULTIPLIER;
    const savedUpgrades = state.prestigeUpgrades;

    localStorage.removeItem(SAVE_KEY);
    let initialState = getInitialState();
    
    // Apply blessing if one was chosen
    if (blessing) {
        initialState = blessing.apply(initialState);
    }
    
    setState({
        ...initialState,
        prestigePoints: newTotalPrestigePoints,
        prestigeCost: newPrestigeCost,
        prestigeUpgrades: savedUpgrades,
    });
    
    toast({ title: t('prestigeTitle'), description: t('prestigeDescription', { points: newPointsEarned }) });
  }, [state.money, state.prestigeCost, state.prestigePoints, state.prestigeUpgrades, toast, t, calculatePrestigePointsToGain]);


  const toggleSectorMap = useCallback(() => {
    setState(prevState => ({ ...prevState, isSectorMapOpen: !prevState.isSectorMapOpen }));
  }, []);

  const getCurrentSectorUnlockCost = useCallback(() => {
    const unlockedCount = state.unlockedSectors.length - 1; // Subtract initial free sector
    return INITIAL_SECTOR_UNLOCK_COST * Math.pow(SECTOR_UNLOCK_COST_MULTIPLIER, unlockedCount);
  }, [state.unlockedSectors.length]);

  const unlockSector = useCallback((sectorName: SectorName) => {
    const cost = getCurrentSectorUnlockCost();
    
    if (state.money >= cost) {
      setState(prevState => ({
        ...prevState,
        money: prevState.money - cost,
        unlockedSectors: [...prevState.unlockedSectors, sectorName],
      }));
      toast({
        title: t('sectorUnlockedTitle'),
        description: t('sectorUnlockedDescription', { sector: t(`sectors.${sectorName}.name`) }),
      });
    } else {
      toast({
        title: t('notEnoughMoneyTitle'),
        description: t('notEnoughMoneyDescription'),
        variant: 'destructive',
      });
    }
  }, [state.money, t, toast, getCurrentSectorUnlockCost]);

  const buyPrestigeUpgrade = useCallback((upgradeId: PrestigeUpgradeId) => {
    const upgrade = PRESTIGE_UPGRADES[upgradeId];
    const currentLevel = state.prestigeUpgrades[upgradeId] || 0;
    const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
    
    if (state.prestigePoints >= cost) {
      setState(prevState => ({
        ...prevState,
        prestigePoints: prevState.prestigePoints - cost,
        prestigeUpgrades: {
          ...prevState.prestigeUpgrades,
          [upgradeId]: currentLevel + 1,
        },
      }));
      toast({ title: t('upgradePurchasedTitle'), description: t(`prestigeUpgrades.${upgradeId}.name`) });
    } else {
      toast({ title: t('notEnoughPrestigePointsTitle'), description: t('notEnoughPrestigePointsDescription'), variant: 'destructive' });
    }
  }, [state.prestigePoints, state.prestigeUpgrades, toast, t]);
  

  const contextValue = useMemo(() => ({
    ...state,
    handleDrop,
    buyAsset,
    handleClick,
    resetGame,
    prestigeReset,
    unlockSector,
    toggleSectorMap,
    getCurrentSectorUnlockCost,
    calculatePrestigePointsToGain,
    buyPrestigeUpgrade,
    getXPForNextLevel,
    getAssetCost,
  }), [state, handleDrop, buyAsset, handleClick, resetGame, prestigeReset, unlockSector, toggleSectorMap, getCurrentSectorUnlockCost, calculatePrestigePointsToGain, buyPrestigeUpgrade, getXPForNextLevel, getAssetCost]);

  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
