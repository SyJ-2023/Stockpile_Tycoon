
import type { AssetDef, NewsEvent, Sector, SectorName, PrestigeUpgrade } from './types';
import { AnalystIcon } from '@/components/icons/analyst-icon';
import { StockExchangeIcon } from '@/components/icons/stock-exchange-icon';
import { AITraderIcon } from '@/components/icons/ai-trader-icon';
import { InvestmentFundIcon } from '@/components/icons/investment-fund-icon';
import { DataCenterIcon } from '@/components/icons/data-center-icon';
import { CorporateOfficeIcon } from '@/components/icons/corporate-office-icon';
import { FarmerIcon } from '@/components/icons/farmer-icon';
import { SiloIcon } from '@/components/icons/silo-icon';
import { CornIcon } from '@/components/icons/corn-icon';
import { SmallApartmentIcon } from '@/components/icons/small-apartment-icon';
import { OfficeBuildingIcon } from '@/components/icons/office-building-icon';
import { ResidentialTowerIcon } from '@/components/icons/residential-tower-icon';
import { ClinicIcon } from '@/components/icons/clinic-icon';
import { HospitalIcon } from '@/components/icons/hospital-icon';
import { PharmacyLabIcon } from '@/components/icons/pharmacy-lab-icon';
import { Landmark, Sprout, Cpu, Building2, HeartPulse, Users, Scale, Megaphone, Briefcase, Link, CircleCheck, Search, Handshake, LandmarkIcon, Target, Box, VenetianMask, Building, Globe, FolderKanban, ShoppingCart, Hotel, Warehouse, FactoryIcon, Sun, VenetianMaskIcon, Drama, Car, LandPlot, Building2Icon, Waves, Earth, Sailboat, Ambulance, HandCoins, Stethoscope, Microscope, BotMessageSquare, Dna, Brain, Syringe, Biohazard, ShieldAlert, BadgePlus, UserCheck, TestTube2, Workflow, Recycle } from 'lucide-react';
import { DeveloperIcon } from '@/components/icons/developer-icon';
import { QuantumComputerIcon } from '@/components/icons/quantum-computer-icon';
import { SocialNetworkIcon } from '@/components/icons/social-network-icon';
import { CloudProviderIcon } from '@/components/icons/cloud-provider-icon';
import { GigafactoryIcon } from '@/components/icons/gigafactory-icon';
import { SemiconductorIcon } from '@/components/icons/semiconductor-icon';
import { RoboticsFirmIcon } from '@/components/icons/robotics-firm-icon';
import { VRPlatformIcon } from '@/components/icons/vr-platform-icon';
import { BrokerIcon } from '@/components/icons/broker-icon';
import { SavingsIcon } from '@/components/icons/savings-icon';
import { ATMIcon } from '@/components/icons/atm-icon';
import { OptionsTraderIcon } from '@/components/icons/options-trader-icon';
import { CommodityTraderIcon } from '@/components/icons/commodity-trader-icon';
import { ForexTraderIcon } from '@/components/icons/forex-trader-icon';
import { GoldVaultIcon } from '@/components/icons/gold-vault-icon';
import { PaymentGatewayIcon } from '@/components/icons/payment-gateway-icon';
import { P2PLendingIcon } from '@/components/icons/p2p-lending-icon';
import { RoboAdvisorIcon } from '@/components/icons/robo-advisor-icon';
import { CryptoValidatorIcon } from '@/components/icons/crypto-validator-icon';
import { LiquidityPoolIcon } from '@/components/icons/liquidity-pool-icon';
import { YieldFarmIcon } from '@/components/icons/yield-farm-icon';
import { InvestmentBankIcon } from '@/components/icons/investment-bank-icon';
import { ClearingHouseIcon } from '@/components/icons/clearing-house-icon';
import { CreditBureauIcon } from '@/components/icons/credit-bureau-icon';
import { VentureCapitalFundIcon } from '@/components/icons/venture-capital-fund-icon';
import { HPCIcon } from '@/components/icons/hpc-icon';
import { SaaSIcon } from '@/components/icons/saas-platform-icon';
import { CybersecurityFirmIcon } from '@/components/icons/cybersecurity-firm-icon';
import { GamingStudioIcon } from '@/components/icons/gaming-studio-icon';
import { MachineLearningModelIcon } from '@/components/icons/machine-learning-model-icon';
import { DroneDeliveryFleetIcon } from '@/components/icons/drone-delivery-fleet-icon';
import { SmartHomeHubIcon } from '@/components/icons/smart-home-hub-icon';
import { IoTNetworkIcon } from '@/components/icons/iot-network-icon';
import { StreamingServiceIcon } from '@/components/icons/streaming-service-icon';
import { AutonomousVehicleIcon } from '@/components/icons/autonomous-vehicle-icon';
import { NeuralInterfaceIcon } from '@/components/icons/neural-interface-icon';
import { TractorIcon } from '@/components/icons/tractor-icon';
import { GreenhouseIcon } from '@/components/icons/greenhouse-icon';
import { IrrigationSystemIcon } from '@/components/icons/irrigation-system-icon';
import { WheatFieldIcon } from '@/components/icons/wheat-field-icon';
import { LivestockPenIcon } from '@/components/icons/livestock-pen-icon';
import { DairyFarmIcon } from '@/components/icons/dairy-farm-icon';
import { CombineHarvesterIcon } from '@/components/icons/combine-harvester-icon';
import { PesticideDroneIcon } from '@/components/icons/pesticide-drone-icon';
import { VerticalFarmIcon } from '@/components/icons/vertical-farm-icon';
import { AutomatedFarmIcon } from '@/components/icons/automated-farm-icon';
import { FoodProcessingPlantIcon } from '@/components/icons/food-processing-plant-icon';
import { LogisticsNetworkIcon } from '@/components/icons/logistics-network-icon';
import { BioResearchLabIcon } from '@/components/icons/bio-research-lab-icon';
import { AquacultureFarmIcon } from '@/components/icons/aquaculture-farm-icon';
import { OrchardIcon } from '@/components/icons/orchard-icon';
import { FertilizerPlantIcon } from '@/components/icons/fertilizer-plant-icon';
import { FarmToTableServiceIcon } from '@/components/icons/farm-to-table-service-icon';
import { SoybeanFieldIcon } from '@/components/icons/soybean-field-icon';
import { RicePaddyIcon } from '@/components/icons/rice-paddy-icon';
import { RanchIcon } from '@/components/icons/ranch-icon';

export const INITIAL_SECTOR_UNLOCK_COST = 1000000;
export const SECTOR_UNLOCK_COST_MULTIPLIER = 8;

export const PRESTIGE_UPGRADES: Record<string, Omit<PrestigeUpgrade, 'level'>> = {
  initialPrestige: {
    id: 'initialPrestige',
    name: 'Initial Prestige',
    description: 'Start each IPO with bonus prestige points.',
    baseCost: 1,
    costMultiplier: 2,
    effect: (level) => level,
    effectDescription: (effect) => `+${effect} prestige points on reset.`
  },
  initialMoney: {
    id: 'initialMoney',
    name: 'Seed Funding',
    description: 'Start each IPO with more money.',
    baseCost: 2,
    costMultiplier: 2.5,
    effect: (level) => 10 * Math.pow(level, 2),
    effectDescription: (effect) => `Start with $${effect.toLocaleString()}.`
  },
  globalMultiplier: {
    id: 'globalMultiplier',
    name: 'Global Synergy',
    description: 'Permanently increase all DPC and DPS gains.',
    baseCost: 5,
    costMultiplier: 3,
    effect: (level) => 1 + level * 0.01,
    effectDescription: (effect) => `+${((effect - 1) * 100).toFixed(0)}% to all gains.`
  },
  xpMultiplier: {
    id: 'xpMultiplier',
    name: 'Accelerated Learning',
    description: 'Gain more experience from merging assets.',
    baseCost: 3,
    costMultiplier: 2,
    effect: (level) => 1 + level * 0.1,
    effectDescription: (effect) => `+${((effect - 1) * 100).toFixed(0)}% XP gain.`
  }
}

const FINANCE_ASSETS: AssetDef[] = [
  {
    baseName: 'Analyst',
    type: 'Click',
    icon: AnalystIcon,
    unlockSectorLevel: 1,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Junior Analyst', cost: 10, dpc_bonus: 1, dps_bonus: 0 },
      { level: 2, name: 'Analyst', cost: 17, dpc_bonus: 2, dps_bonus: 0 },
      { level: 3, name: 'Senior Analyst', cost: 29, dpc_bonus: 4, dps_bonus: 0 },
      { level: 4, name: 'Lead Analyst', cost: 49, dpc_bonus: 8, dps_bonus: 0 },
      { level: 5, name: 'Chief Analyst', cost: 83, dpc_bonus: 16, dps_bonus: 0 },
    ],
  },
   {
    baseName: 'Broker',
    type: 'Click',
    icon: BrokerIcon,
    unlockSectorLevel: 2,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Trainee Broker', cost: 150, dpc_bonus: 3, dps_bonus: 0 },
      { level: 2, name: 'Stockbroker', cost: 255, dpc_bonus: 6, dps_bonus: 0 },
      { level: 3, name: 'Senior Broker', cost: 433, dpc_bonus: 12, dps_bonus: 0 },
      { level: 4, name: 'Prime Broker', cost: 736, dpc_bonus: 24, dps_bonus: 0 },
      { level: 5, name: 'Master Broker', cost: 1251, dpc_bonus: 48, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'StockExchange',
    type: 'Idle',
    icon: StockExchangeIcon,
    unlockSectorLevel: 1,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Small Desk', cost: 25, dpc_bonus: 0, dps_bonus: 0.5 },
      { level: 2, name: 'Trading Desk', cost: 43, dpc_bonus: 0, dps_bonus: 1 },
      { level: 3, name: 'Trading Pit', cost: 73, dpc_bonus: 0, dps_bonus: 2 },
      { level: 4, name: 'Trading Floor', cost: 124, dpc_bonus: 0, dps_bonus: 4 },
      { level: 5, name: 'Exchange Floor', cost: 211, dpc_bonus: 0, dps_bonus: 8 },
    ],
  },
  {
    baseName: 'InvestmentFund',
    type: 'Hybrid',
    icon: InvestmentFundIcon,
    unlockSectorLevel: 5,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Micro Fund', cost: 1000, dpc_bonus: 5, dps_bonus: 10 },
      { level: 2, name: 'Hedge Fund', cost: 1700, dpc_bonus: 10, dps_bonus: 20 },
      { level: 3, name: 'Mutual Fund', cost: 2890, dpc_bonus: 20, dps_bonus: 40 },
      { level: 4, name: 'Index Fund', cost: 4913, dpc_bonus: 40, dps_bonus: 80 },
      { level: 5, name: 'Sovereign Wealth Fund', cost: 8352, dpc_bonus: 80, dps_bonus: 160 },
    ],
  },
    {
    baseName: 'SavingsAccount',
    type: 'Idle',
    icon: SavingsIcon,
    unlockSectorLevel: 3,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Piggy Bank', cost: 300, dpc_bonus: 0, dps_bonus: 2 },
      { level: 2, name: 'Savings Account', cost: 510, dpc_bonus: 0, dps_bonus: 4 },
      { level: 3, name: 'Certificate of Deposit', cost: 867, dpc_bonus: 0, dps_bonus: 8 },
      { level: 4, name: 'High-Yield Savings', cost: 1474, dpc_bonus: 0, dps_bonus: 16 },
      { level: 5, name: 'Offshore Account', cost: 2506, dpc_bonus: 0, dps_bonus: 32 },
    ],
  },
  {
    baseName: 'ATM',
    type: 'Hybrid',
    icon: ATMIcon,
    unlockSectorLevel: 4,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Single ATM', cost: 800, dpc_bonus: 4, dps_bonus: 4 },
      { level: 2, name: 'ATM Network', cost: 1360, dpc_bonus: 8, dps_bonus: 8 },
      { level: 3, name: 'Interbank Network', cost: 2312, dpc_bonus: 16, dps_bonus: 16 },
      { level: 4, name: 'Global ATM Alliance', cost: 3930, dpc_bonus: 32, dps_bonus: 32 },
      { level: 5, name: 'Cashless Payment System', cost: 6681, dpc_bonus: 64, dps_bonus: 64 },
    ],
  },
  {
    baseName: 'OptionsTrader',
    type: 'Click',
    icon: OptionsTraderIcon,
    unlockSectorLevel: 6,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Puts & Calls Novice', cost: 3500, dpc_bonus: 50, dps_bonus: 0 },
      { level: 2, name: 'Derivatives Specialist', cost: 5950, dpc_bonus: 100, dps_bonus: 0 },
      { level: 3, name: 'Volatility Expert', cost: 10115, dpc_bonus: 200, dps_bonus: 0 },
      { level: 4, name: 'Exotics Trader', cost: 17195, dpc_bonus: 400, dps_bonus: 0 },
      { level: 5, name: 'Gamma Scalper God', cost: 29232, dpc_bonus: 800, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'CommodityTrader',
    type: 'Idle',
    icon: CommodityTraderIcon,
    unlockSectorLevel: 7,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Grain Trader', cost: 6000, dpc_bonus: 0, dps_bonus: 50 },
      { level: 2, name: 'Oil Baron', cost: 10200, dpc_bonus: 0, dps_bonus: 100 },
      { level: 3, name: 'Metals Magnate', cost: 17340, dpc_bonus: 0, dps_bonus: 200 },
      { level: 4, name: 'Futures Guru', cost: 29478, dpc_bonus: 0, dps_bonus: 400 },
      { level: 5, name: 'Global Resource Cartel', cost: 50112, dpc_bonus: 0, dps_bonus: 800 },
    ],
  },
  {
    baseName: 'ForexTrader',
    type: 'Click',
    icon: ForexTraderIcon,
    unlockSectorLevel: 8,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Currency Speculator', cost: 8000, dpc_bonus: 100, dps_bonus: 0 },
      { level: 2, name: 'FX Analyst', cost: 13600, dpc_bonus: 200, dps_bonus: 0 },
      { level: 3, name: 'Carry Trade Pro', cost: 23120, dpc_bonus: 400, dps_bonus: 0 },
      { level: 4, name: 'Global Macro Trader', cost: 39304, dpc_bonus: 800, dps_bonus: 0 },
      { level: 5, 'name': 'Central Bank Whisperer', cost: 66817, dpc_bonus: 1600, dps_bonus: 0 },
    ],
  },
    {
    baseName: 'GoldVault',
    type: 'Idle',
    icon: GoldVaultIcon,
    unlockSectorLevel: 9,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Safe Deposit Box', cost: 20000, dpc_bonus: 0, dps_bonus: 250 },
      { level: 2, name: 'Bank Vault', cost: 34000, dpc_bonus: 0, dps_bonus: 500 },
      { level: 3, name: 'Bullion Depository', cost: 57800, dpc_bonus: 0, dps_bonus: 1000 },
      { level: 4, name: 'Fort Knox Jr.', cost: 98260, dpc_bonus: 0, dps_bonus: 2000 },
      { level: 5, name: 'Global Gold Reserve', cost: 167042, dpc_bonus: 0, dps_bonus: 4000 },
    ],
  },
  {
    baseName: 'PaymentGateway',
    type: 'Click',
    icon: PaymentGatewayIcon,
    unlockSectorLevel: 10,
    category: 'Finance',
    levels: [
      { level: 1, name: 'e-Commerce Plugin', cost: 40000, dpc_bonus: 500, dps_bonus: 0 },
      { level: 2, name: 'Payment Processor', cost: 68000, dpc_bonus: 1000, dps_bonus: 0 },
      { level: 3, name: 'Fintech Platform', cost: 115600, dpc_bonus: 2000, dps_bonus: 0 },
      { level: 4, name: 'Global Payments Net', cost: 196520, dpc_bonus: 4000, dps_bonus: 0 },
      { level: 5, name: 'World Trade Ledger', cost: 334084, dpc_bonus: 8000, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'P2PLending',
    type: 'Idle',
    icon: P2PLendingIcon,
    unlockSectorLevel: 11,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Microlending Site', cost: 60000, dpc_bonus: 0, dps_bonus: 1000 },
      { level: 2, name: 'P2P Platform', cost: 102000, dpc_bonus: 0, dps_bonus: 2000 },
      { level: 3, name: 'Automated Underwriting', cost: 173400, dpc_bonus: 0, dps_bonus: 4000 },
      { level: 4, name: 'Global Lending Market', cost: 294780, dpc_bonus: 0, dps_bonus: 8000 },
      { level: 5, name: 'Decentralized Bank', cost: 501126, dpc_bonus: 0, dps_bonus: 16000 },
    ],
  },
  {
    baseName: 'RoboAdvisor',
    type: 'Hybrid',
    icon: RoboAdvisorIcon,
    unlockSectorLevel: 12,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Portfolio Balancer', cost: 85000, dpc_bonus: 300, dps_bonus: 1500 },
      { level: 2, name: 'ETF Allocator', cost: 144500, dpc_bonus: 600, dps_bonus: 3000 },
      { level: 3, name: 'Tax-Loss Harvester', cost: 245650, dpc_bonus: 1200, dps_bonus: 6000 },
      { level: 4, name: 'AI Financial Planner', cost: 417605, dpc_bonus: 2400, dps_bonus: 12000 },
      { level: 5, name: 'Wealth Management AI', cost: 709928, dpc_bonus: 4800, dps_bonus: 24000 },
    ],
  },
  {
    baseName: 'CryptoValidator',
    type: 'Click',
    icon: CryptoValidatorIcon,
    unlockSectorLevel: 13,
    category: 'Finance',
    levels: [
      { level: 1, name: 'PoW Miner', cost: 200000, dpc_bonus: 2000, dps_bonus: 0 },
      { level: 2, name: 'PoS Validator', cost: 340000, dpc_bonus: 4000, dps_bonus: 0 },
      { level: 3, name: 'Staking Pool', cost: 578000, dpc_bonus: 8000, dps_bonus: 0 },
      { level: 4, name: 'Blockchain Oracle', cost: 982600, dpc_bonus: 16000, dps_bonus: 0 },
      { level: 5, name: 'Layer-2 Sequencer', cost: 1670420, dpc_bonus: 32000, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'LiquidityPool',
    type: 'Idle',
    icon: LiquidityPoolIcon,
    unlockSectorLevel: 14,
    category: 'Finance',
    levels: [
      { level: 1, name: 'DEX Pool', cost: 400000, dpc_bonus: 0, dps_bonus: 5000 },
      { level: 2, name: 'AMM Provider', cost: 680000, dpc_bonus: 0, dps_bonus: 10000 },
      { level: 3, name: 'Impermanent Loss Hedger', cost: 1156000, dpc_bonus: 0, dps_bonus: 20000 },
      { level: 4, 'name': 'Cross-Chain Bridge', cost: 1965200, dpc_bonus: 0, dps_bonus: 40000 },
      { level: 5, name: 'DeFi Treasury', cost: 3340840, dpc_bonus: 0, dps_bonus: 80000 },
    ],
  },
  {
    baseName: 'YieldFarm',
    type: 'Idle',
    icon: YieldFarmIcon,
    unlockSectorLevel: 15,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Stablecoin Farm', cost: 800000, dpc_bonus: 0, dps_bonus: 12000 },
      { level: 2, name: 'Leveraged Farm', cost: 1360000, dpc_bonus: 0, dps_bonus: 24000 },
      { level: 3, name: 'Auto-Compounder', cost: 2312000, dpc_bonus: 0, dps_bonus: 48000 },
      { level: 4, name: 'Yield Aggregator', cost: 3930400, dpc_bonus: 0, dps_bonus: 96000 },
      { level: 5, 'name': 'Multi-Strategy Vault', cost: 6681680, dpc_bonus: 0, dps_bonus: 192000 },
    ],
  },
  {
    baseName: 'InvestmentBank',
    type: 'Hybrid',
    icon: InvestmentBankIcon,
    unlockSectorLevel: 16,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Boutique M&A Firm', cost: 2000000, dpc_bonus: 10000, dps_bonus: 25000 },
      { level: 2, name: 'IPO Underwriter', cost: 3400000, dpc_bonus: 20000, dps_bonus: 50000 },
      { level: 3, name: 'Bulge Bracket Bank', cost: 5780000, dpc_bonus: 40000, dps_bonus: 100000 },
      { level: 4, name: 'Global Financial Services', cost: 9826000, dpc_bonus: 80000, dps_bonus: 200000 },
      { level: 5, name: 'Economic Mastermind', cost: 16704200, dpc_bonus: 160000, dps_bonus: 400000 },
    ],
  },
  {
    baseName: 'ClearingHouse',
    type: 'Idle',
    icon: ClearingHouseIcon,
    unlockSectorLevel: 17,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Settlement Service', cost: 4000000, dpc_bonus: 0, dps_bonus: 50000 },
      { level: 2, name: 'Central Counterparty', cost: 6800000, dpc_bonus: 0, dps_bonus: 100000 },
      { level: 3, name: 'Derivatives Clearing Org', cost: 11560000, dpc_bonus: 0, dps_bonus: 200000 },
      { level: 4, 'name': 'Global Trade Repository', cost: 19652000, dpc_bonus: 0, dps_bonus: 400000 },
      { level: 5, name: 'Financial System Backbone', cost: 33408400, dpc_bonus: 0, dps_bonus: 800000 },
    ],
  },
  {
    baseName: 'CreditBureau',
    type: 'Click',
    icon: CreditBureauIcon,
    unlockSectorLevel: 18,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Credit Reporter', cost: 6000000, dpc_bonus: 50000, dps_bonus: 0 },
      { level: 2, name: 'Risk Scorer', cost: 10200000, dpc_bonus: 100000, dps_bonus: 0 },
      { level: 3, 'name': 'Identity Verifier', cost: 17340000, dpc_bonus: 200000, dps_bonus: 0 },
      { level: 4, name: 'Global Credit Authority', cost: 29478000, dpc_bonus: 400000, dps_bonus: 0 },
      { level: 5, name: 'Economic Identity Oracle', cost: 50112600, dpc_bonus: 800000, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'VentureCapitalFund',
    type: 'Hybrid',
    icon: VentureCapitalFundIcon,
    unlockSectorLevel: 19,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Angel Investor', cost: 8000000, dpc_bonus: 30000, dps_bonus: 100000 },
      { level: 2, name: 'Seed Fund', cost: 13600000, dpc_bonus: 60000, dps_bonus: 200000 },
      { level: 3, name: 'Series A Fund', cost: 23120000, dpc_bonus: 120000, dps_bonus: 400000 },
      { level: 4, name: 'Growth Equity Fund', cost: 39304000, dpc_bonus: 240000, dps_bonus: 800000 },
      { level: 5, 'name': 'Unicorn Hunter', cost: 66816800, dpc_bonus: 480000, dps_bonus: 1600000 },
    ],
  },
  {
    baseName: 'HPC',
    type: 'Idle',
    icon: HPCIcon,
    unlockSectorLevel: 20,
    category: 'Finance',
    levels: [
      { level: 1, name: 'Modeling Cluster', cost: 20000000, dpc_bonus: 0, dps_bonus: 250000 },
      { level: 2, name: 'Risk Simulation Grid', cost: 34000000, dpc_bonus: 0, dps_bonus: 500000 },
      { level: 3, name: 'HFT Colocation Center', cost: 57800000, dpc_bonus: 0, dps_bonus: 1000000 },
      { level: 4, name: 'AI Trading Supercomputer', cost: 98260000, dpc_bonus: 0, dps_bonus: 2000000 },
      { level: 5, name: 'Market Singularity Engine', cost: 167042000, dpc_bonus: 0, dps_bonus: 4000000 },
    ],
  },
];

const TECH_ASSETS: AssetDef[] = [
  {
    baseName: 'Developer',
    type: 'Click',
    icon: DeveloperIcon,
    unlockSectorLevel: 1,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Intern', cost: 12, dpc_bonus: 1.1, dps_bonus: 0 },
      { level: 2, name: 'Junior Dev', cost: 20, dpc_bonus: 2.2, dps_bonus: 0 },
      { level: 3, name: 'Mid-level Dev', cost: 34, dpc_bonus: 4.4, dps_bonus: 0 },
      { level: 4, name: 'Senior Dev', cost: 58, dpc_bonus: 8.8, dps_bonus: 0 },
      { level: 5, name: 'Principal Engineer', cost: 98, dpc_bonus: 17.6, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'AI_Trader',
    type: 'Hybrid',
    icon: AITraderIcon,
    unlockSectorLevel: 2,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Script Bot', cost: 200, dpc_bonus: 2, dps_bonus: 2 },
      { level: 2, name: 'Momentum Bot', cost: 340, dpc_bonus: 4, dps_bonus: 4 },
      { level: 3, name: 'Arbitrage Bot', cost: 578, dpc_bonus: 8, dps_bonus: 8 },
      { level: 4, name: 'ML Bot', cost: 982, dpc_bonus: 16, dps_bonus: 16 },
      { level: 5, name: 'HFT Swarm', cost: 1669, dpc_bonus: 32, dps_bonus: 32 },
    ],
  },
  {
    baseName: 'QuantumComputer',
    type: 'Idle',
    icon: QuantumComputerIcon,
    unlockSectorLevel: 20,
    category: 'Technology',
    levels: [
      { level: 1, name: '5-Qubit Chip', cost: 5e8, dpc_bonus: 0, dps_bonus: 1e6 },
      { level: 2, name: '20-Qubit Processor', cost: 5e9, dpc_bonus: 0, dps_bonus: 1e7 },
      { level: 3, name: '100-Qubit Supercomputer', cost: 5e10, dpc_bonus: 0, dps_bonus: 1e8 },
      { level: 4, name: 'Quantum Supremacy Rig', cost: 5e11, dpc_bonus: 0, dps_bonus: 1e9 },
      { level: 5, name: 'Simulation Engine', cost: 5e12, dpc_bonus: 0, dps_bonus: 1e10 },
    ],
  },
    {
    baseName: 'SocialNetwork',
    type: 'Idle',
    icon: SocialNetworkIcon,
    unlockSectorLevel: 3,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Campus Forum', cost: 1500, dpc_bonus: 0, dps_bonus: 15 },
      { level: 2, name: 'City-wide App', cost: 2550, dpc_bonus: 0, dps_bonus: 30 },
      { level: 3, name: 'National Platform', cost: 4335, dpc_bonus: 0, dps_bonus: 60 },
      { level: 4, name: 'Global Phenomenon', cost: 7370, dpc_bonus: 0, dps_bonus: 120 },
      { level: 5, name: 'The Metaverse', cost: 12500, dpc_bonus: 0, dps_bonus: 240 },
    ],
  },
  {
    baseName: 'CloudProvider',
    type: 'Idle',
    icon: CloudProviderIcon,
    unlockSectorLevel: 4,
    category: 'Technology',
    levels: [
      { level: 1, name: 'VPS Hosting', cost: 3000, dpc_bonus: 0, dps_bonus: 30 },
      { level: 2, name: 'Elastic Compute', cost: 5100, dpc_bonus: 0, dps_bonus: 60 },
      { level: 3, name: 'Serverless Platform', cost: 8670, dpc_bonus: 0, dps_bonus: 120 },
      { level: 4, name: 'Global CDN', cost: 14700, dpc_bonus: 0, dps_bonus: 240 },
      { level: 5, 'name': 'Interplanetary Network', cost: 25000, dpc_bonus: 0, dps_bonus: 480 },
    ],
  },
  {
    baseName: 'DataCenter',
    type: 'Idle',
    icon: DataCenterIcon,
    unlockSectorLevel: 1,
    levels: [
      { level: 1, name: 'Server Rack', cost: 30, dpc_bonus: 0, dps_bonus: 0.8 },
      { level: 2, name: 'Server Room', cost: 51, dpc_bonus: 0, dps_bonus: 1.6 },
      { level: 3, name: 'Data Hall', cost: 87, dpc_bonus: 0, dps_bonus: 3.2 },
      { level: 4, name: 'Data Center', cost: 148, dpc_bonus: 0, dps_bonus: 6.4 },
      { level: 5, name: 'Global Data Network', cost: 252, dpc_bonus: 0, dps_bonus: 12.8 },
    ],
    category: 'Technology'
  },
   {
    baseName: 'Gigafactory',
    type: 'Idle',
    icon: GigafactoryIcon,
    unlockSectorLevel: 10,
    category: 'Technology',
    levels: [
        { level: 1, name: 'Assembly Line', cost: 7.5e5, dpc_bonus: 0, dps_bonus: 7500 },
        { level: 2, name: 'Automated Factory', cost: 1.2e6, dpc_bonus: 0, dps_bonus: 15000 },
        { level: 3, name: 'Gigafactory', cost: 2e6, dpc_bonus: 0, dps_bonus: 30000 },
        { level: 4, name: 'Terafactory', cost: 3.4e6, dpc_bonus: 0, dps_bonus: 60000 },
        { level: 5, name: 'Planet-scale Manufacturing', cost: 5.8e6, dpc_bonus: 0, dps_bonus: 120000 },
    ]
  },
   {
    baseName: 'Semiconductor',
    type: 'Click',
    icon: SemiconductorIcon,
    unlockSectorLevel: 11,
    category: 'Technology',
    levels: [
        { level: 1, name: '14nm Chip', cost: 20000, dpc_bonus: 100, dps_bonus: 0 },
        { level: 2, name: '7nm Chip', cost: 34000, dpc_bonus: 200, dps_bonus: 0 },
        { level: 3, name: '5nm Chip', cost: 57800, dpc_bonus: 400, dps_bonus: 0 },
        { level: 4, name: '3nm Chip', cost: 98200, dpc_bonus: 800, dps_bonus: 0 },
        { level: 5, name: '1nm Chip', cost: 167000, dpc_bonus: 1600, dps_bonus: 0 },
    ]
  },
  {
    baseName: 'RoboticsFirm',
    type: 'Hybrid',
    icon: RoboticsFirmIcon,
    unlockSectorLevel: 12,
    category: 'Technology',
    levels: [
        { level: 1, name: 'Warehouse Bot', cost: 3e6, dpc_bonus: 5000, dps_bonus: 30000 },
        { level: 2, name: 'Delivery Drone', cost: 5.1e6, dpc_bonus: 10000, dps_bonus: 60000 },
        { level: 3, name: 'Bipedal Robot', cost: 8.6e6, dpc_bonus: 20000, dps_bonus: 120000 },
        { level: 4, name: 'Android Assistant', cost: 1.4e7, dpc_bonus: 40000, dps_bonus: 240000 },
        { level: 5, name: 'Sentient AI Workforce', cost: 2.4e7, dpc_bonus: 80000, dps_bonus: 480000 },
    ]
  },
  {
    baseName: 'VRPlatform',
    type: 'Hybrid',
    icon: VRPlatformIcon,
    unlockSectorLevel: 13,
    category: 'Technology',
    levels: [
        { level: 1, name: 'VR Arcade', cost: 60000, dpc_bonus: 300, dps_bonus: 500 },
        { level: 2, name: 'VR Headset', cost: 120000, dpc_bonus: 600, dps_bonus: 1000 },
        { level: 3, name: 'Full-Dive VR', cost: 200000, dpc_bonus: 1200, dps_bonus: 2000 },
        { level: 4, name: 'Neural Interface', cost: 340000, dpc_bonus: 2400, dps_bonus: 4000 },
        { level: 5, name: 'The Matrix', cost: 580000, dpc_bonus: 4800, dps_bonus: 8000 },
    ]
  },
  {
    baseName: 'SaaSPlatform',
    type: 'Idle',
    icon: SaaSIcon,
    unlockSectorLevel: 6,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Micro-SaaS', cost: 7000, dpc_bonus: 0, dps_bonus: 100 },
      { level: 2, name: 'Niche Tool', cost: 11900, dpc_bonus: 0, dps_bonus: 200 },
      { level: 3, name: 'Business Suite', cost: 20230, dpc_bonus: 0, dps_bonus: 400 },
      { level: 4, name: 'Enterprise Platform', cost: 34391, dpc_bonus: 0, dps_bonus: 800 },
      { level: 5, name: 'Industry Standard', cost: 58465, dpc_bonus: 0, dps_bonus: 1600 },
    ],
  },
  {
    baseName: 'CybersecurityFirm',
    type: 'Click',
    icon: CybersecurityFirmIcon,
    unlockSectorLevel: 7,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Virus Scanner', cost: 10000, dpc_bonus: 150, dps_bonus: 0 },
      { level: 2, name: 'Firewall Provider', cost: 17000, dpc_bonus: 300, dps_bonus: 0 },
      { level: 3, name: 'Pentesting Team', cost: 28900, dpc_bonus: 600, dps_bonus: 0 },
      { level: 4, name: 'Threat Intelligence', cost: 49130, dpc_bonus: 1200, dps_bonus: 0 },
      { level: 5, name: 'Global Security Ops', cost: 83521, dpc_bonus: 2400, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'GamingStudio',
    type: 'Hybrid',
    icon: GamingStudioIcon,
    unlockSectorLevel: 8,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Indie Dev', cost: 13000, dpc_bonus: 50, dps_bonus: 50 },
      { level: 2, name: 'Mobile Game', cost: 22100, dpc_bonus: 100, dps_bonus: 100 },
      { level: 3, name: 'AA Studio', cost: 37570, dpc_bonus: 200, dps_bonus: 200 },
      { level: 4, name: 'AAA Publisher', cost: 63869, dpc_bonus: 400, dps_bonus: 400 },
      { level: 5, name: 'Esports League', cost: 108577, dpc_bonus: 800, dps_bonus: 800 },
    ],
  },
  {
    baseName: 'MachineLearningModel',
    type: 'Idle',
    icon: MachineLearningModelIcon,
    unlockSectorLevel: 9,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Image Recognition', cost: 25000, dpc_bonus: 0, dps_bonus: 300 },
      { level: 2, name: 'NLP Engine', cost: 42500, dpc_bonus: 0, dps_bonus: 600 },
      { level: 3, name: 'Generative Model', cost: 72250, dpc_bonus: 0, dps_bonus: 1200 },
      { level: 4, name: 'Large Language Model', cost: 122825, dpc_bonus: 0, dps_bonus: 2400 },
      { level: 5, name: 'Artificial General Intelligence', cost: 208802, dpc_bonus: 0, dps_bonus: 4800 },
    ],
  },
  {
    baseName: 'DroneDeliveryFleet',
    type: 'Idle',
    icon: DroneDeliveryFleetIcon,
    unlockSectorLevel: 14,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Local Fleet', cost: 350000, dpc_bonus: 0, dps_bonus: 4000 },
      { level: 2, name: 'City-wide Fleet', cost: 595000, dpc_bonus: 0, dps_bonus: 8000 },
      { level: 3, name: 'Regional Network', cost: 1011500, dpc_bonus: 0, dps_bonus: 16000 },
      { level: 4, name: 'National Grid', cost: 1719550, dpc_bonus: 0, dps_bonus: 32000 },
      { level: 5, name: 'Global Logistics', cost: 2923235, dpc_bonus: 0, dps_bonus: 64000 },
    ],
  },
  {
    baseName: 'SmartHomeHub',
    type: 'Hybrid',
    icon: SmartHomeHubIcon,
    unlockSectorLevel: 15,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Smart Speaker', cost: 50000, dpc_bonus: 200, dps_bonus: 200 },
      { level: 2, name: 'Connected Hub', cost: 85000, dpc_bonus: 400, dps_bonus: 400 },
      { level: 3, name: 'Home Automator', cost: 144500, dpc_bonus: 800, dps_bonus: 800 },
      { level: 4, name: 'AI Assistant', cost: 245650, dpc_bonus: 1600, dps_bonus: 1600 },
      { level: 5, name: 'Ambient Computing', cost: 417605, dpc_bonus: 3200, dps_bonus: 3200 },
    ],
  },
  {
    baseName: 'IoTNetwork',
    type: 'Idle',
    icon: IoTNetworkIcon,
    unlockSectorLevel: 16,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Sensor Network', cost: 700000, dpc_bonus: 0, dps_bonus: 8000 },
      { level: 2, name: 'Smart City Grid', cost: 1190000, dpc_bonus: 0, dps_bonus: 16000 },
      { level: 3, name: 'Industrial IoT', cost: 2023000, dpc_bonus: 0, dps_bonus: 32000 },
      { level: 4, name: 'Global Mesh Network', cost: 3439100, dpc_bonus: 0, dps_bonus: 64000 },
      { level: 5, name: 'Planetary Intelligence', cost: 5846470, dpc_bonus: 0, dps_bonus: 128000 },
    ],
  },
  {
    baseName: 'StreamingService',
    type: 'Click',
    icon: StreamingServiceIcon,
    unlockSectorLevel: 17,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Niche Service', cost: 90000, dpc_bonus: 1000, dps_bonus: 0 },
      { level: 2, name: 'Content Library', cost: 153000, dpc_bonus: 2000, dps_bonus: 0 },
      { level: 3, name: 'Original Production', cost: 260100, dpc_bonus: 4000, dps_bonus: 0 },
      { level: 4, name: 'Global Platform', cost: 442170, dpc_bonus: 8000, dps_bonus: 0 },
      { level: 5, name: 'Culture Monopoly', cost: 751689, dpc_bonus: 16000, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'AutonomousVehicle',
    type: 'Idle',
    icon: AutonomousVehicleIcon,
    unlockSectorLevel: 18,
    category: 'Technology',
    levels: [
      { level: 1, name: 'Level 2 Autonomy', cost: 8e6, dpc_bonus: 0, dps_bonus: 100000 },
      { level: 2, name: 'Level 3 Autonomy', cost: 1.36e7, dpc_bonus: 0, dps_bonus: 200000 },
      { level: 3, name: 'Level 4 Robo-Taxi', cost: 2.31e7, dpc_bonus: 0, dps_bonus: 400000 },
      { level: 4, name: 'Level 5 Pod', cost: 3.93e7, dpc_bonus: 0, dps_bonus: 800000 },
      { level: 5, name: 'Hive-Mind Fleet', cost: 6.68e7, dpc_bonus: 0, dps_bonus: 1600000 },
    ],
  },
  {
    baseName: 'NeuralInterface',
    type: 'Hybrid',
    icon: NeuralInterfaceIcon,
    unlockSectorLevel: 19,
    category: 'Technology',
    levels: [
      { level: 1, name: 'BCI Prototype', cost: 4e7, dpc_bonus: 50000, dps_bonus: 200000 },
      { level: 2, name: 'Cognitive Enhancer', cost: 6.8e7, dpc_bonus: 100000, dps_bonus: 400000 },
      { level: 3, name: 'Dream Weaver', cost: 1.15e8, dpc_bonus: 200000, dps_bonus: 800000 },
      { level: 4, name: 'Mind Upload', cost: 1.96e8, dpc_bonus: 400000, dps_bonus: 1600000 },
      { level: 5, name: 'Digital Consciousness', cost: 3.34e8, dpc_bonus: 800000, dps_bonus: 3200000 },
    ],
  },
];

const AGRICULTURE_ASSETS: AssetDef[] = [
  {
    baseName: 'Farmer',
    type: 'Click',
    icon: FarmerIcon,
    unlockSectorLevel: 1,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Hobby Farmer', cost: 15, dpc_bonus: 1.2, dps_bonus: 0 },
      { level: 2, name: 'Smallholder', cost: 25, dpc_bonus: 2.5, dps_bonus: 0 },
      { level: 3, name: 'Farm Manager', cost: 42, dpc_bonus: 5, dps_bonus: 0 },
      { level: 4, name: 'Landowner', cost: 71, dpc_bonus: 10, dps_bonus: 0 },
      { level: 5, name: 'Agribusiness Owner', cost: 120, dpc_bonus: 20, dps_bonus: 0 },
    ],
  },
  {
    baseName: 'Silo',
    type: 'Idle',
    icon: SiloIcon,
    unlockSectorLevel: 1,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Small Silo', cost: 50, dpc_bonus: 0, dps_bonus: 1 },
      { level: 2, name: 'Grain Silo', cost: 85, dpc_bonus: 0, dps_bonus: 2 },
      { level: 3, name: 'Silo Complex', cost: 144, dpc_bonus: 0, dps_bonus: 4 },
      { level: 4, name: 'Automated Silo', cost: 245, dpc_bonus: 0, dps_bonus: 8 },
      { level: 5, name: 'Grain Elevator', cost: 416, dpc_bonus: 0, dps_bonus: 16 },
    ],
  },
   {
    baseName: 'Corn',
    type: 'Idle',
    icon: CornIcon,
    unlockSectorLevel: 2,
    category: 'Commodity',
    levels: [
      { level: 1, name: 'Corn Seed', cost: 80, dpc_bonus: 0, dps_bonus: 1.5 },
      { level: 2, name: 'Corn Stalk', cost: 136, dpc_bonus: 0, dps_bonus: 3 },
      { level: 3, name: 'Corn Field', cost: 231, dpc_bonus: 0, dps_bonus: 6 },
      { level: 4, name: 'Corn Plantation', cost: 393, dpc_bonus: 0, dps_bonus: 12 },
      { level: 5, name: 'Corn Monopoly', cost: 668, dpc_bonus: 0, dps_bonus: 24 },
    ],
  },
  {
    baseName: 'Tractor',
    type: 'Hybrid',
    icon: TractorIcon,
    unlockSectorLevel: 3,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Old Tractor', cost: 400, dpc_bonus: 5, dps_bonus: 2 },
      { level: 2, name: 'Modern Tractor', cost: 680, dpc_bonus: 10, dps_bonus: 4 },
      { level: 3, name: 'GPS Tractor', cost: 1156, dpc_bonus: 20, dps_bonus: 8 },
      { level: 4, name: 'Autonomous Tractor', cost: 1965, dpc_bonus: 40, dps_bonus: 16 },
      { level: 5, name: 'Tractor Fleet', cost: 3340, dpc_bonus: 80, dps_bonus: 32 },
    ]
  },
  {
    baseName: 'Greenhouse',
    type: 'Idle',
    icon: GreenhouseIcon,
    unlockSectorLevel: 4,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Small Greenhouse', cost: 800, dpc_bonus: 0, dps_bonus: 10 },
      { level: 2, name: 'Commercial Greenhouse', cost: 1360, dpc_bonus: 0, dps_bonus: 20 },
      { level: 3, name: 'Hydroponics Setup', cost: 2312, dpc_bonus: 0, dps_bonus: 40 },
      { level: 4, name: 'Aeroponics Facility', cost: 3930, dpc_bonus: 0, dps_bonus: 80 },
      { level: 5, name: 'Biosphere', cost: 6681, dpc_bonus: 0, dps_bonus: 160 },
    ]
  },
  {
    baseName: 'IrrigationSystem',
    type: 'Idle',
    icon: IrrigationSystemIcon,
    unlockSectorLevel: 5,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Sprinkler', cost: 1500, dpc_bonus: 0, dps_bonus: 20 },
      { level: 2, name: 'Drip Irrigation', cost: 2550, dpc_bonus: 0, dps_bonus: 40 },
      { level: 3, name: 'Center Pivot', cost: 4335, dpc_bonus: 0, dps_bonus: 80 },
      { level: 4, name: 'Smart Irrigation', cost: 7370, dpc_bonus: 0, dps_bonus: 160 },
      { level: 5, name: 'Weather-Controlled System', cost: 12528, dpc_bonus: 0, dps_bonus: 320 },
    ]
  },
  {
    baseName: 'WheatField',
    type: 'Idle',
    icon: WheatFieldIcon,
    unlockSectorLevel: 2,
    category: 'Commodity',
    levels: [
      { level: 1, name: 'Wheat Patch', cost: 250, dpc_bonus: 0, dps_bonus: 3 },
      { level: 2, name: 'Wheat Field', cost: 425, dpc_bonus: 0, dps_bonus: 6 },
      { level: 3, name: 'Large Field', cost: 722, dpc_bonus: 0, dps_bonus: 12 },
      { level: 4, name: 'Industrial Farm', cost: 1227, dpc_bonus: 0, dps_bonus: 24 },
      { level: 5, name: 'Global Breadbasket', cost: 2086, dpc_bonus: 0, dps_bonus: 48 },
    ]
  },
  {
    baseName: 'LivestockPen',
    type: 'Idle',
    icon: LivestockPenIcon,
    unlockSectorLevel: 6,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Chicken Coop', cost: 3000, dpc_bonus: 0, dps_bonus: 40 },
      { level: 2, name: 'Pig Pen', cost: 5100, dpc_bonus: 0, dps_bonus: 80 },
      { level: 3, name: 'Sheep Pasture', cost: 8670, dpc_bonus: 0, dps_bonus: 160 },
      { level: 4, name: 'Cattle Feedlot', cost: 14739, dpc_bonus: 0, dps_bonus: 320 },
      { level: 5, name: 'Industrial Livestock Op', cost: 25056, dpc_bonus: 0, dps_bonus: 640 },
    ]
  },
  {
    baseName: 'DairyFarm',
    type: 'Idle',
    icon: DairyFarmIcon,
    unlockSectorLevel: 7,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Small Dairy', cost: 5000, dpc_bonus: 0, dps_bonus: 60 },
      { level: 2, name: 'Mechanized Dairy', cost: 8500, dpc_bonus: 0, dps_bonus: 120 },
      { level: 3, name: 'Automated Milking', cost: 14450, dpc_bonus: 0, dps_bonus: 240 },
      { level: 4, 'name': 'Cheese & Yogurt Plant', cost: 24565, dpc_bonus: 0, dps_bonus: 480 },
      { level: 5, 'name': 'Global Dairy Corp', cost: 41760, dpc_bonus: 0, dps_bonus: 960 },
    ]
  },
  {
    baseName: 'CombineHarvester',
    type: 'Click',
    icon: CombineHarvesterIcon,
    unlockSectorLevel: 8,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Old Harvester', cost: 7000, dpc_bonus: 100, dps_bonus: 0 },
      { level: 2, name: 'Modern Combine', cost: 11900, dpc_bonus: 200, dps_bonus: 0 },
      { level: 3, name: 'GPS Combine', cost: 20230, dpc_bonus: 400, dps_bonus: 0 },
      { level: 4, name: 'Autonomous Combine', cost: 34391, dpc_bonus: 800, dps_bonus: 0 },
      { level: 5, name: 'Harvester Fleet', cost: 58465, dpc_bonus: 1600, dps_bonus: 0 },
    ]
  },
  {
    baseName: 'PesticideDrone',
    type: 'Click',
    icon: PesticideDroneIcon,
    unlockSectorLevel: 9,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Sprayer Drone', cost: 10000, dpc_bonus: 150, dps_bonus: 0 },
      { level: 2, name: 'Precision Sprayer', cost: 17000, dpc_bonus: 300, dps_bonus: 0 },
      { level: 3, name: 'Drone Swarm', cost: 28900, dpc_bonus: 600, dps_bonus: 0 },
      { level: 4, name: 'AI Crop Doctor', cost: 49130, dpc_bonus: 1200, dps_bonus: 0 },
      { level: 5, name: 'Ecological Control System', cost: 83521, dpc_bonus: 2400, dps_bonus: 0 },
    ]
  },
  {
    baseName: 'VerticalFarm',
    type: 'Hybrid',
    icon: VerticalFarmIcon,
    unlockSectorLevel: 10,
    category: 'Agriculture',
    levels: [
      { level: 1, 'name': 'Indoor Setup', cost: 20000, dpc_bonus: 50, dps_bonus: 200 },
      { level: 2, 'name': 'Automated Racks', cost: 34000, dpc_bonus: 100, dps_bonus: 400 },
      { level: 3, 'name': 'Building Farm', cost: 57800, dpc_bonus: 200, dps_bonus: 800 },
      { level: 4, 'name': 'Skyscraper Farm', cost: 98260, dpc_bonus: 400, dps_bonus: 1600 },
      { level: 5, 'name': 'Arcology Farm', cost: 167042, dpc_bonus: 800, dps_bonus: 3200 },
    ]
  },
  {
    baseName: 'AutomatedFarm',
    type: 'Idle',
    icon: AutomatedFarmIcon,
    unlockSectorLevel: 11,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Robotic Weeder', cost: 80000, dpc_bonus: 0, dps_bonus: 1000 },
      { level: 2, name: 'Sensor Network', cost: 136000, dpc_bonus: 0, dps_bonus: 2000 },
      { level: 3, name: 'AI Farm Manager', cost: 231200, dpc_bonus: 0, dps_bonus: 4000 },
      { level: 4, 'name': 'Fully Autonomous Farm', cost: 393040, dpc_bonus: 0, dps_bonus: 8000 },
      { level: 5, name: 'Global Agri-AI', cost: 668168, dpc_bonus: 0, dps_bonus: 16000 },
    ]
  },
  {
    baseName: 'FoodProcessingPlant',
    type: 'Idle',
    icon: FoodProcessingPlantIcon,
    unlockSectorLevel: 12,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Canning Line', cost: 150000, dpc_bonus: 0, dps_bonus: 2000 },
      { level: 2, name: 'Freezing Facility', cost: 255000, dpc_bonus: 0, dps_bonus: 4000 },
      { level: 3, name: 'Packaging Plant', cost: 433500, dpc_bonus: 0, dps_bonus: 8000 },
      { level: 4, name: 'Branded Foods Factory', cost: 737000, dpc_bonus: 0, dps_bonus: 16000 },
      { level: 5, 'name': 'Global Food Conglomerate', cost: 1252800, dpc_bonus: 0, dps_bonus: 32000 },
    ]
  },
  {
    baseName: 'LogisticsNetwork',
    type: 'Hybrid',
    icon: LogisticsNetworkIcon,
    unlockSectorLevel: 13,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Local Delivery', cost: 300000, dpc_bonus: 300, dps_bonus: 3000 },
      { level: 2, name: 'Refrigerated Trucks', cost: 510000, dpc_bonus: 600, dps_bonus: 6000 },
      { level: 3, name: 'Rail Network', cost: 867000, dpc_bonus: 1200, dps_bonus: 12000 },
      { level: 4, name: 'Air Freight', cost: 1473900, dpc_bonus: 2400, dps_bonus: 24000 },
      { level: 5, 'name': 'Global Cold Chain', cost: 2505630, dpc_bonus: 4800, dps_bonus: 48000 },
    ]
  },
  {
    baseName: 'BioResearchLab',
    type: 'Click',
    icon: BioResearchLabIcon,
    unlockSectorLevel: 14,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Seed Lab', cost: 800000, dpc_bonus: 10000, dps_bonus: 0 },
      { level: 2, name: 'Tissue Culture Lab', cost: 1360000, dpc_bonus: 20000, dps_bonus: 0 },
      { level: 3, name: 'Genetic Sequencer', cost: 2312000, dpc_bonus: 40000, dps_bonus: 0 },
      { level: 4, 'name': 'CRISPR Lab', cost: 3930400, dpc_bonus: 80000, dps_bonus: 0 },
      { level: 5, name: 'Synthetic Biology Forge', cost: 6681680, dpc_bonus: 160000, dps_bonus: 0 },
    ]
  },
  {
    baseName: 'AquacultureFarm',
    type: 'Idle',
    icon: AquacultureFarmIcon,
    unlockSectorLevel: 15,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Fish Pond', cost: 40000, dpc_bonus: 0, dps_bonus: 500 },
      { level: 2, name: 'Fish Farm', cost: 68000, dpc_bonus: 0, dps_bonus: 1000 },
      { level: 3, name: 'Offshore Pens', cost: 115600, dpc_bonus: 0, dps_bonus: 2000 },
      { level: 4, 'name': 'RAS Facility', cost: 196520, dpc_bonus: 0, dps_bonus: 4000 },
      { level: 5, name: 'Global Seafood Supplier', cost: 334084, dpc_bonus: 0, dps_bonus: 8000 },
    ]
  },
  {
    baseName: 'Orchard',
    type: 'Idle',
    icon: OrchardIcon,
    unlockSectorLevel: 16,
    category: 'Agriculture',
    levels: [
      { level: 1, 'name': 'Apple Orchard', cost: 12000, dpc_bonus: 0, dps_bonus: 150 },
      { level: 2, 'name': 'Citrus Grove', cost: 20400, dpc_bonus: 0, dps_bonus: 300 },
      { level: 3, 'name': 'Berry Farm', cost: 34680, dpc_bonus: 0, dps_bonus: 600 },
      { level: 4, 'name': 'Exotic Fruit Plantation', cost: 58956, dpc_bonus: 0, dps_bonus: 1200 },
      { level: 5, 'name': 'Global Fruit Cartel', cost: 100225, dpc_bonus: 0, dps_bonus: 2400 },
    ]
  },
  {
    baseName: 'FertilizerPlant',
    type: 'Idle',
    icon: FertilizerPlantIcon,
    unlockSectorLevel: 17,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Compost Yard', cost: 400000, dpc_bonus: 0, dps_bonus: 6000 },
      { level: 2, name: 'Nitrogen Plant', cost: 680000, dpc_bonus: 0, dps_bonus: 12000 },
      { level: 3, name: 'Phosphate Mine', cost: 1156000, dpc_bonus: 0, dps_bonus: 24000 },
      { level: 4, 'name': 'Potash Production', cost: 1965200, dpc_bonus: 0, dps_bonus: 48000 },
      { level: 5, name: 'Agrochemical Giant', cost: 3340840, dpc_bonus: 0, dps_bonus: 96000 },
    ]
  },
  {
    baseName: 'FarmToTableService',
    type: 'Hybrid',
    icon: FarmToTableServiceIcon,
    unlockSectorLevel: 18,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Farmers Market Stall', cost: 600000, dpc_bonus: 1000, dps_bonus: 5000 },
      { level: 2, 'name': 'Subscription Box', cost: 1020000, dpc_bonus: 2000, dps_bonus: 10000 },
      { level: 3, 'name': 'Restaurant Supplier', cost: 1734000, dpc_bonus: 4000, dps_bonus: 20000 },
      { level: 4, 'name': 'Organic Grocery Chain', cost: 2947800, dpc_bonus: 8000, dps_bonus: 40000 },
      { level: 5, 'name': 'Gourmet Food Network', cost: 5011260, dpc_bonus: 16000, dps_bonus: 80000 },
    ]
  },
  {
    baseName: 'SoybeanField',
    type: 'Idle',
    icon: SoybeanFieldIcon,
    unlockSectorLevel: 19,
    category: 'Commodity',
    levels: [
      { level: 1, name: 'Soybean Patch', cost: 700, dpc_bonus: 0, dps_bonus: 8 },
      { level: 2, name: 'Soybean Field', cost: 1190, dpc_bonus: 0, dps_bonus: 16 },
      { level: 3, name: 'Industrial Field', cost: 2023, dpc_bonus: 0, dps_bonus: 32 },
      { level: 4, name: 'Soybean Corporation', cost: 3439, dpc_bonus: 0, dps_bonus: 64 },
      { level: 5, 'name': 'Global Soy Monopoly', cost: 5846, dpc_bonus: 0, dps_bonus: 128 },
    ]
  },
  {
    baseName: 'RicePaddy',
    type: 'Idle',
    icon: RicePaddyIcon,
    unlockSectorLevel: 20,
    category: 'Commodity',
    levels: [
      { level: 1, name: 'Rice Paddy', cost: 1200, dpc_bonus: 0, dps_bonus: 15 },
      { level: 2, name: 'Terraced Paddy', cost: 2040, dpc_bonus: 0, dps_bonus: 30 },
      { level: 3, name: 'Automated Paddy', cost: 3468, dpc_bonus: 0, dps_bonus: 60 },
      { level: 4, name: 'Industrial Rice Farm', cost: 5895, dpc_bonus: 0, dps_bonus: 120 },
      { level: 5, name: 'Global Rice Exchange', cost: 10022, dpc_bonus: 0, dps_bonus: 240 },
    ]
  },
  {
    baseName: 'Ranch',
    type: 'Hybrid',
    icon: RanchIcon,
    unlockSectorLevel: 10,
    category: 'Agriculture',
    levels: [
      { level: 1, name: 'Small Ranch', cost: 15000, dpc_bonus: 50, dps_bonus: 100 },
      { level: 2, name: 'Cattle Ranch', cost: 25500, dpc_bonus: 100, dps_bonus: 200 },
      { level: 3, name: 'Mega Ranch', cost: 43350, dpc_bonus: 200, dps_bonus: 400 },
      { level: 4, name: 'Wagyu Farm', cost: 73700, dpc_bonus: 400, dps_bonus: 800 },
      { level: 5, name: 'Livestock Empire', cost: 125290, dpc_bonus: 800, dps_bonus: 1600 },
    ]
  },
];

const CORPORATE_ASSETS: AssetDef[] = [
  {
    baseName: 'CorporateOffice',
    type: 'Hybrid',
    icon: CorporateOfficeIcon,
    unlockSectorLevel: 1,
    category: 'Corporate',
    levels: [
      { level: 1, name: 'Small Office', cost: 25, dpc_bonus: 2, dps_bonus: 2 },
      { level: 2, name: 'Regional HQ', cost: 43, dpc_bonus: 4, dps_bonus: 4 },
      { level: 3, name: 'National HQ', cost: 73, dpc_bonus: 8, dps_bonus: 8 },
      { level: 4, name: 'Continental HQ', cost: 123, dpc_bonus: 16, dps_bonus: 16 },
      { level: 5, name: 'Global Skyscraper', cost: 209, dpc_bonus: 32, dps_bonus: 32 },
    ]
  },
  { baseName: 'HRDepartment', type: 'Idle', icon: Users, category: 'Corporate', unlockSectorLevel: 2, levels: [ { level: 1, name: 'HR Assistant', cost: 300, dpc_bonus: 0, dps_bonus: 25 }, { level: 2, name: 'HR Manager', cost: 510, dpc_bonus: 0, dps_bonus: 50 }, { level: 3, name: 'HR Director', cost: 867, dpc_bonus: 0, dps_bonus: 100 }, { level: 4, name: 'Chief Human Resources Officer', cost: 1473, dpc_bonus: 0, dps_bonus: 200 }, { level: 5, name: 'Global Talent Management', cost: 2505, dpc_bonus: 0, dps_bonus: 400 } ] },
  { baseName: 'LegalTeam', type: 'Click', icon: Scale, category: 'Corporate', unlockSectorLevel: 3, levels: [ { level: 1, name: 'Paralegal', cost: 400, dpc_bonus: 30, dps_bonus: 0 }, { level: 2, name: 'Corporate Lawyer', cost: 680, dpc_bonus: 60, dps_bonus: 0 }, { level: 3, name: 'Senior Counsel', cost: 1156, dpc_bonus: 120, dps_bonus: 0 }, { level: 4, name: 'General Counsel', cost: 1965, dpc_bonus: 240, dps_bonus: 0 }, { level: 5, name: 'Global Legal Department', cost: 3340, dpc_bonus: 480, dps_bonus: 0 } ] },
  { baseName: 'MarketingAgency', type: 'Hybrid', icon: Megaphone, category: 'Corporate', unlockSectorLevel: 4, levels: [ { level: 1, name: 'Social Media Intern', cost: 500, dpc_bonus: 15, dps_bonus: 15 }, { level: 2, name: 'Ad Campaign Manager', cost: 850, dpc_bonus: 30, dps_bonus: 30 }, { level: 3, name: 'Marketing Director', cost: 1445, dpc_bonus: 60, dps_bonus: 60 }, { level: 4, name: 'Chief Marketing Officer', cost: 2456, dpc_bonus: 120, dps_bonus: 120 }, { level: 5, name: 'Global Branding', cost: 4176, dpc_bonus: 240, dps_bonus: 240 } ] },
  { baseName: 'ConsultingFirm', type: 'Click', icon: Briefcase, category: 'Corporate', unlockSectorLevel: 5, levels: [ { level: 1, name: 'Junior Consultant', cost: 6000, dpc_bonus: 500, dps_bonus: 0 }, { level: 2, name: 'Management Consultant', cost: 10200, dpc_bonus: 1000, dps_bonus: 0 }, { level: 3, name: 'Senior Partner', cost: 17340, dpc_bonus: 2000, dps_bonus: 0 }, { level: 4, name: 'Strategy Consulting', cost: 29478, dpc_bonus: 4000, dps_bonus: 0 }, { level: 5, name: 'Global Advisory Firm', cost: 50112, dpc_bonus: 8000, dps_bonus: 0 } ] },
  { baseName: 'SupplyChainManagement', type: 'Idle', icon: Link, category: 'Corporate', unlockSectorLevel: 6, levels: [ { level: 1, name: 'Logistics Coordinator', cost: 7000, dpc_bonus: 0, dps_bonus: 80 }, { level: 2, name: 'Procurement Manager', cost: 11900, dpc_bonus: 0, dps_bonus: 160 }, { level: 3, name: 'Global Supply Chain', cost: 20230, dpc_bonus: 0, dps_bonus: 320 }, { level: 4, name: 'Automated Warehousing', cost: 34391, dpc_bonus: 0, dps_bonus: 640 }, { level: 5, name: 'Just-In-Time Global Network', cost: 58464, dpc_bonus: 0, dps_bonus: 1280 } ] },
  { baseName: 'QualityAssurance', type: 'Click', icon: CircleCheck, category: 'Corporate', unlockSectorLevel: 7, levels: [ { level: 1, name: 'QA Tester', cost: 8000, dpc_bonus: 80, dps_bonus: 0 }, { level: 2, name: 'QA Lead', cost: 13600, dpc_bonus: 160, dps_bonus: 0 }, { level: 3, name: 'Six Sigma Black Belt', cost: 23120, dpc_bonus: 320, dps_bonus: 0 }, { level: 4, name: 'Head of Quality', cost: 39304, dpc_bonus: 640, dps_bonus: 0 }, { level: 5, name: 'Total Quality Management', cost: 66816, dpc_bonus: 1280, dps_bonus: 0 } ] },
  { baseName: 'RandDDivision', type: 'Hybrid', icon: Search, category: 'Corporate', unlockSectorLevel: 8, levels: [ { level: 1, name: 'Research Intern', cost: 10000, dpc_bonus: 40, dps_bonus: 100 }, { level: 2, name: 'R&D Engineer', cost: 17000, dpc_bonus: 80, dps_bonus: 200 }, { level: 3, name: 'Innovation Lab', cost: 28900, dpc_bonus: 160, dps_bonus: 400 }, { level: 4, name: 'Skunkworks Project', cost: 49130, dpc_bonus: 320, dps_bonus: 800 }, { level: 5, name: 'Global Research Center', cost: 83521, dpc_bonus: 640, dps_bonus: 1600 } ] },
  { baseName: 'PublicRelations', type: 'Idle', icon: Handshake, category: 'Corporate', unlockSectorLevel: 9, levels: [ { level: 1, name: 'PR Intern', cost: 12000, dpc_bonus: 0, dps_bonus: 150 }, { level: 2, name: 'Press Secretary', cost: 20400, dpc_bonus: 0, dps_bonus: 300 }, { level: 3, name: 'Crisis Management Team', cost: 34680, dpc_bonus: 0, dps_bonus: 600 }, { level: 4, name: 'Global Communications', cost: 58956, dpc_bonus: 0, dps_bonus: 1200 }, { level: 5, name: 'Reputation Management', cost: 100225, dpc_bonus: 0, dps_bonus: 2400 } ] },
  { baseName: 'MergersAndAcquisitions', type: 'Click', icon: LandmarkIcon, category: 'Corporate', unlockSectorLevel: 10, levels: [ { level: 1, name: 'Due Diligence Team', cost: 30000, dpc_bonus: 400, dps_bonus: 0 }, { level: 2, name: 'Acquisition Analyst', cost: 51000, dpc_bonus: 800, dps_bonus: 0 }, { level: 3, name: 'Hostile Takeover Specialist', cost: 86700, dpc_bonus: 1600, dps_bonus: 0 }, { level: 4, name: 'Corporate Raider', cost: 147390, dpc_bonus: 3200, dps_bonus: 0 }, { level: 5, 'name': 'Conglomerate Architect', cost: 250563, dpc_bonus: 6400, dps_bonus: 0 } ] },
  { baseName: 'LobbyingGroup', type: 'Idle', icon: Target, category: 'Corporate', unlockSectorLevel: 11, levels: [ { level: 1, name: 'Political Donation', cost: 50000, dpc_bonus: 0, dps_bonus: 1000 }, { level: 2, name: 'Lobbying Firm', cost: 85000, dpc_bonus: 0, dps_bonus: 2000 }, { level: 3, name: 'Super PAC', cost: 144500, dpc_bonus: 0, dps_bonus: 4000 }, { level: 4, name: 'Regulatory Capture', cost: 245650, dpc_bonus: 0, dps_bonus: 8000 }, { level: 5, name: 'Shadow Government', cost: 417605, dpc_bonus: 0, dps_bonus: 16000 } ] },
  { baseName: 'OutsourcingFirm', type: 'Idle', icon: Box, category: 'Corporate', unlockSectorLevel: 12, levels: [ { level: 1, name: 'Offshore Team', cost: 100000, dpc_bonus: 0, dps_bonus: 2500 }, { level: 2, name: 'Business Process Outsourcing', cost: 170000, dpc_bonus: 0, dps_bonus: 5000 }, { level: 3, name: 'Global Delivery Center', cost: 289000, dpc_bonus: 0, dps_bonus: 10000 }, { level: 4, 'name': '24/7 Operations', cost: 491300, dpc_bonus: 0, dps_bonus: 20000 }, { level: 5, name: 'Efficiency Engine', cost: 835210, dpc_bonus: 0, dps_bonus: 40000 } ] },
  { baseName: 'ExecutiveSuite', type: 'Hybrid', icon: VenetianMask, category: 'Corporate', unlockSectorLevel: 13, levels: [ { level: 1, name: 'Middle Manager', cost: 300000, dpc_bonus: 1000, dps_bonus: 3000 }, { level: 2, name: 'Vice President', cost: 510000, dpc_bonus: 2000, dps_bonus: 6000 }, { level: 3, name: 'C-Suite Executive', cost: 867000, dpc_bonus: 4000, dps_bonus: 12000 }, { level: 4, name: 'CEO', cost: 1473900, dpc_bonus: 8000, dps_bonus: 24000 }, { level: 5, name: 'Chairman of the Board', cost: 2505630, dpc_bonus: 16000, dps_bonus: 48000 } ] },
  { baseName: 'BoardOfDirectors', type: 'Idle', icon: Building, category: 'Corporate', unlockSectorLevel: 14, levels: [ { level: 1, name: 'Advisory Board', cost: 600000, dpc_bonus: 0, dps_bonus: 10000 }, { level: 2, name: 'Board of Directors', cost: 1020000, dpc_bonus: 0, dps_bonus: 20000 }, { level: 3, name: 'Independent Directors', cost: 1734000, dpc_bonus: 0, dps_bonus: 40000 }, { level: 4, 'name': 'Golden Parachute', cost: 2947800, dpc_bonus: 0, dps_bonus: 80000 }, { level: 5, name: 'Illuminati Council', cost: 5011260, dpc_bonus: 0, dps_bonus: 160000 } ] },
  { baseName: 'InnovationHub', type: 'Hybrid', icon: Globe, category: 'Corporate', unlockSectorLevel: 15, levels: [ { level: 1, name: 'Startup Incubator', cost: 1500000, dpc_bonus: 5000, dps_bonus: 20000 }, { level: 2, name: 'Corporate Accelerator', cost: 2550000, dpc_bonus: 10000, dps_bonus: 40000 }, { level: 3, name: 'Venture Studio', cost: 4335000, dpc_bonus: 20000, dps_bonus: 80000 }, { level: 4, name: 'Idea Factory', cost: 7370000, dpc_bonus: 40000, dps_bonus: 160000 }, { level: 5, name: 'Singularity Lab', cost: 12528950, dpc_bonus: 80000, dps_bonus: 320000 } ] },
  { baseName: 'CorporateTreasury', type: 'Idle', icon: FolderKanban, category: 'Corporate', unlockSectorLevel: 16, levels: [ { level: 1, name: 'Cash Management', cost: 3000000, dpc_bonus: 0, dps_bonus: 50000 }, { level: 2, name: 'Debt Issuance', cost: 5100000, dpc_bonus: 0, dps_bonus: 100000 }, { level: 3, name: 'Share Buybacks', cost: 8670000, dpc_bonus: 0, dps_bonus: 200000 }, { level: 4, 'name': 'Currency Hedging', cost: 14739000, dpc_bonus: 0, dps_bonus: 400000 }, { level: 5, name: 'Global Capital Allocation', cost: 25056300, dpc_bonus: 0, dps_bonus: 800000 } ] },
  { baseName: 'RiskManagement', type: 'Click', icon: VenetianMask, category: 'Corporate', unlockSectorLevel: 17, levels: [ { level: 1, name: 'Compliance Officer', cost: 4000000, dpc_bonus: 50000, dps_bonus: 0 }, { level: 2, name: 'Internal Audit', cost: 6800000, dpc_bonus: 100000, dps_bonus: 0 }, { level: 3, name: 'Stress Testing', cost: 11560000, dpc_bonus: 200000, dps_bonus: 0 }, { level: 4, 'name': 'Chief Risk Officer', cost: 19652000, dpc_bonus: 400000, dps_bonus: 0 }, { level: 5, name: 'Pre-Crime Division', cost: 33408400, dpc_bonus: 800000, dps_bonus: 0 } ] },
  { baseName: 'CorporateEspionage', type: 'Click', icon: VenetianMask, category: 'Corporate', unlockSectorLevel: 18, levels: [ { level: 1, name: 'Market Research', cost: 6000000, dpc_bonus: 80000, dps_bonus: 0 }, { level: 2, name: 'Competitive Intelligence', cost: 10200000, dpc_bonus: 160000, dps_bonus: 0 }, { level: 3, name: 'Insider Trading', cost: 17340000, dpc_bonus: 320000, dps_bonus: 0 }, { level: 4, 'name': 'Industrial Sabotage', cost: 29478000, dpc_bonus: 640000, dps_bonus: 0 }, { level: 5, name: 'Corporate Raider', cost: 50112600, dpc_bonus: 1280000, dps_bonus: 0 } ] },
  { baseName: 'HoldingCompany', type: 'Idle', icon: Building2, category: 'Corporate', unlockSectorLevel: 19, levels: [ { level: 1, name: 'Subsidiary', cost: 15000000, dpc_bonus: 0, dps_bonus: 200000 }, { level: 2, name: 'Parent Company', cost: 25500000, dpc_bonus: 0, dps_bonus: 400000 }, { level: 3, name: 'Conglomerate', cost: 43350000, dpc_bonus: 0, dps_bonus: 800000 }, { level: 4, 'name': 'Multinational Corporation', cost: 73700000, dpc_bonus: 0, dps_bonus: 1600000 }, { level: 5, name: 'Keiretsu', cost: 125289500, dpc_bonus: 0, dps_bonus: 3200000 } ] },
  { baseName: 'GlobalConglomerate', type: 'Hybrid', icon: Globe, category: 'Corporate', unlockSectorLevel: 20, levels: [ { level: 1, name: 'International Expansion', cost: 30000000, dpc_bonus: 100000, dps_bonus: 400000 }, { level: 2, name: 'Global Monopoly', cost: 51000000, dpc_bonus: 200000, dps_bonus: 800000 }, { level: 3, 'name': 'Too Big to Fail', cost: 86700000, dpc_bonus: 400000, dps_bonus: 1600000 }, { level: 4, name: 'Megacorporation', cost: 147390000, dpc_bonus: 800000, dps_bonus: 3200000 }, { level: 5, name: 'Galactic Empire', cost: 250563000, dpc_bonus: 1600000, dps_bonus: 6400000 } ] },
];

const REAL_ESTATE_ASSETS: AssetDef[] = [
    {
      baseName: 'SmallApartment',
      type: 'Idle',
      icon: SmallApartmentIcon,
      unlockSectorLevel: 1,
      category: 'Real Estate',
      levels: [
        { level: 1, name: 'Studio', cost: 20, dpc_bonus: 0, dps_bonus: 0.5 },
        { level: 2, name: '1-Bedroom Apt', cost: 36, dpc_bonus: 0, dps_bonus: 1 },
        { level: 3, name: '2-Bedroom Apt', cost: 65, dpc_bonus: 0, dps_bonus: 2 },
        { level: 4, name: 'Penthouse', cost: 117, dpc_bonus: 0, dps_bonus: 4 },
        { level: 5, name: 'Luxury Condo', cost: 210, dpc_bonus: 0, dps_bonus: 8 },
      ]
    },
    {
      baseName: 'OfficeBuilding',
      type: 'Idle',
      icon: OfficeBuildingIcon,
      unlockSectorLevel: 2,
      category: 'Real Estate',
      levels: [
        { level: 1, name: 'Small Office Space', cost: 800, dpc_bonus: 0, dps_bonus: 8 },
        { level: 2, name: 'Office Floor', cost: 1440, dpc_bonus: 0, dps_bonus: 16 },
        { level: 3, name: 'Corporate Building', cost: 2592, dpc_bonus: 0, dps_bonus: 32 },
        { level: 4, name: 'Business Park', cost: 4665, dpc_bonus: 0, dps_bonus: 64 },
        { level: 5, name: 'Tech Campus', cost: 8398, dpc_bonus: 0, dps_bonus: 128 },
      ]
    },
    {
      baseName: 'ResidentialTower',
      type: 'Click',
      icon: ResidentialTowerIcon,
      unlockSectorLevel: 3,
      category: 'Real Estate',
      levels: [
        { level: 1, name: 'Tenement', cost: 4000, dpc_bonus: 20, dps_bonus: 0 },
        { level: 2, name: 'Apartment Block', cost: 7200, dpc_bonus: 40, dps_bonus: 0 },
        { level: 3, name: 'High-Rise', cost: 12960, dpc_bonus: 80, dps_bonus: 0 },
        { level: 4, name: 'Skyscraper', cost: 23328, dpc_bonus: 160, dps_bonus: 0 },
        { level: 5, name: 'Arcology', cost: 41990, dpc_bonus: 320, dps_bonus: 0 },
      ]
    },
    { baseName: 'ShoppingMall', type: 'Idle', icon: ShoppingCart, category: 'Real Estate', unlockSectorLevel: 4, levels: [ { level: 1, name: 'Strip Mall', cost: 20000, dpc_bonus: 0, dps_bonus: 200 }, { level: 2, name: 'Shopping Center', cost: 36000, dpc_bonus: 0, dps_bonus: 400 }, { level: 3, name: 'Regional Mall', cost: 64800, dpc_bonus: 0, dps_bonus: 800 }, { level: 4, name: 'Super-Regional Mall', cost: 116640, dpc_bonus: 0, dps_bonus: 1600 }, { level: 5, name: 'Global Shopping Destination', cost: 209952, dpc_bonus: 0, dps_bonus: 3200 } ] },
    { baseName: 'Hotel', type: 'Hybrid', icon: Hotel, category: 'Real Estate', unlockSectorLevel: 5, levels: [ { level: 1, name: 'Motel', cost: 60000, dpc_bonus: 30, dps_bonus: 500 }, { level: 2, name: '3-Star Hotel', cost: 108000, dpc_bonus: 60, dps_bonus: 1000 }, { level: 3, name: '4-Star Hotel', cost: 194400, dpc_bonus: 120, dps_bonus: 2000 }, { level: 4, name: '5-Star Resort', cost: 349920, dpc_bonus: 240, dps_bonus: 4000 }, { level: 5, name: 'Luxury Hotel Chain', cost: 629856, dpc_bonus: 480, dps_bonus: 8000 } ] },
    { baseName: 'Warehouse', type: 'Idle', icon: Warehouse, category: 'Real Estate', unlockSectorLevel: 6, levels: [ { level: 1, name: 'Storage Unit', cost: 1200, dpc_bonus: 0, dps_bonus: 12 }, { level: 2, name: 'Small Warehouse', cost: 2160, dpc_bonus: 0, dps_bonus: 24 }, { level: 3, name: 'Distribution Center', cost: 3888, dpc_bonus: 0, dps_bonus: 48 }, { level: 4, name: 'Automated Fulfillment Center', cost: 6998, dpc_bonus: 0, dps_bonus: 96 }, { level: 5, name: 'Global Logistics Hub', cost: 12597, dpc_bonus: 0, dps_bonus: 192 } ] },
    { baseName: 'IndustrialPark', type: 'Idle', icon: FactoryIcon, category: 'Real Estate', unlockSectorLevel: 7, levels: [ { level: 1, name: 'Light Industrial Zone', cost: 180000, dpc_bonus: 0, dps_bonus: 1800 }, { level: 2, name: 'Heavy Industrial Park', cost: 324000, dpc_bonus: 0, dps_bonus: 3600 }, { level: 3, name: 'Manufacturing Hub', cost: 583200, dpc_bonus: 0, dps_bonus: 7200 }, { level: 4, name: 'Special Economic Zone', cost: 1049760, dpc_bonus: 0, dps_bonus: 14400 }, { level: 5, name: 'Global Production Nexus', cost: 1889568, dpc_bonus: 0, dps_bonus: 28800 } ] },
    { baseName: 'LuxuryResort', type: 'Hybrid', icon: Sun, category: 'Real Estate', unlockSectorLevel: 8, levels: [ { level: 1, name: 'Beach Resort', cost: 450000, dpc_bonus: 200, dps_bonus: 5000 }, { level: 2, name: 'Ski Lodge', cost: 810000, dpc_bonus: 400, dps_bonus: 10000 }, { level: 3, name: 'Private Island', cost: 1458000, dpc_bonus: 800, dps_bonus: 20000 }, { level: 4, name: 'Underwater Hotel', cost: 2624400, dpc_bonus: 1600, dps_bonus: 40000 }, { level: 5, name: 'Space Hotel', cost: 4723920, dpc_bonus: 3200, dps_bonus: 80000 } ] },
    { baseName: 'Casino', type: 'Click', icon: VenetianMaskIcon, category: 'Real Estate', unlockSectorLevel: 9, levels: [ { level: 1, name: 'Local Casino', cost: 900000, dpc_bonus: 10000, dps_bonus: 0 }, { level: 2, name: 'Riverboat Casino', cost: 1620000, dpc_bonus: 20000, dps_bonus: 0 }, { level: 3, name: 'Casino Resort', cost: 2916000, dpc_bonus: 40000, dps_bonus: 0 }, { level: 4, name: 'Las Vegas Strip Casino', cost: 5248800, dpc_bonus: 80000, dps_bonus: 0 }, { level: 5, name: 'Global Gaming Empire', cost: 9447840, dpc_bonus: 160000, dps_bonus: 0 } ] },
    { baseName: 'ThemePark', type: 'Hybrid', icon: Drama, category: 'Real Estate', unlockSectorLevel: 10, levels: [ { level: 1, name: 'Amusement Park', cost: 1300000, dpc_bonus: 500, dps_bonus: 15000 }, { level: 2, name: 'Water Park', cost: 2340000, dpc_bonus: 1000, dps_bonus: 30000 }, { level: 3, name: 'Theme Park', cost: 4212000, dpc_bonus: 2000, dps_bonus: 60000 }, { level: 4, name: 'Entertainment Complex', cost: 7581600, dpc_bonus: 4000, dps_bonus: 120000 }, { level: 5, name: 'Global Media Franchise Park', cost: 13646880, dpc_bonus: 8000, dps_bonus: 240000 } ] },
    { baseName: 'ParkingGarage', type: 'Idle', icon: Car, category: 'Real Estate', unlockSectorLevel: 11, levels: [ { level: 1, name: 'Parking Lot', cost: 7000, dpc_bonus: 0, dps_bonus: 70 }, { level: 2, name: 'Parking Garage', cost: 12600, dpc_bonus: 0, dps_bonus: 140 }, { level: 3, name: 'Multi-level Garage', cost: 22680, dpc_bonus: 0, dps_bonus: 280 }, { level: 4, name: 'Automated Parking System', cost: 40824, dpc_bonus: 0, dps_bonus: 560 }, { level: 5, 'name': 'City-wide Parking Monopoly', cost: 73483, dpc_bonus: 0, dps_bonus: 1120 } ] },
    { baseName: 'Land', type: 'Click', icon: LandPlot, category: 'Real Estate', unlockSectorLevel: 12, levels: [ { level: 1, name: 'Empty Plot', cost: 90, dpc_bonus: 1, dps_bonus: 0 }, { level: 2, name: 'Zoned Land', cost: 162, dpc_bonus: 2, dps_bonus: 0 }, { level: 3, name: 'Land with Permits', cost: 291, dpc_bonus: 4, dps_bonus: 0 }, { level: 4, name: 'Shovel-Ready Land', cost: 524, dpc_bonus: 8, dps_bonus: 0 }, { level: 5, name: 'Master-Planned Community', cost: 944, dpc_bonus: 16, dps_bonus: 0 } ] },
    { baseName: 'REIT', type: 'Idle', icon: Building2Icon, category: 'Real Estate', unlockSectorLevel: 13, levels: [ { level: 1, name: 'Residential REIT', cost: 250000, dpc_bonus: 0, dps_bonus: 3000 }, { level: 2, name: 'Commercial REIT', cost: 450000, dpc_bonus: 0, dps_bonus: 6000 }, { level: 3, name: 'Industrial REIT', cost: 810000, dpc_bonus: 0, dps_bonus: 12000 }, { level: 4, name: 'Diversified REIT', cost: 1458000, dpc_bonus: 0, dps_bonus: 24000 }, { level: 5, name: 'Global Property Trust', cost: 2624400, dpc_bonus: 0, dps_bonus: 48000 } ] },
    { baseName: 'HistoricProperty', type: 'Hybrid', icon: Landmark, category: 'Real Estate', unlockSectorLevel: 14, levels: [ { level: 1, name: 'Landmark Building', cost: 350000, dpc_bonus: 150, dps_bonus: 4000 }, { level: 2, name: 'Renovated Castle', cost: 630000, dpc_bonus: 300, dps_bonus: 8000 }, { level: 3, name: 'UNESCO World Heritage Site', cost: 1134000, dpc_bonus: 600, dps_bonus: 16000 }, { level: 4, name: 'National Treasure', cost: 2041200, dpc_bonus: 1200, dps_bonus: 32000 }, { level: 5, 'name': 'Time-Traveling Property', cost: 3674160, dpc_bonus: 2400, dps_bonus: 64000 } ] },
    { baseName: 'WaterfrontProperty', type: 'Idle', icon: Waves, category: 'Real Estate', unlockSectorLevel: 15, levels: [ { level: 1, name: 'Beach House', cost: 700000, dpc_bonus: 0, dps_bonus: 8000 }, { level: 2, name: 'Marina', cost: 1260000, dpc_bonus: 0, dps_bonus: 16000 }, { level: 3, name: 'Private Dock', cost: 2268000, dpc_bonus: 0, dps_bonus: 32000 }, { level: 4, name: 'Yacht Club', cost: 4082400, dpc_bonus: 0, dps_bonus: 64000 }, { level: 5, name: 'Coastal Empire', cost: 7348320, dpc_bonus: 0, dps_bonus: 128000 } ] },
    { baseName: 'PlannedCommunity', type: 'Idle', icon: Earth, category: 'Real Estate', unlockSectorLevel: 16, levels: [ { level: 1, name: 'Gated Community', cost: 2200000, dpc_bonus: 0, dps_bonus: 25000 }, { level: 2, name: 'Golf Community', cost: 3960000, dpc_bonus: 0, dps_bonus: 50000 }, { level: 3, name: 'Eco-Village', cost: 7128000, dpc_bonus: 0, dps_bonus: 100000 }, { level: 4, name: 'Smart City District', cost: 12830400, dpc_bonus: 0, dps_bonus: 200000 }, { level: 5, name: 'Utopian Society', cost: 23094720, dpc_bonus: 0, dps_bonus: 400000 } ] },
    { baseName: 'Suburb', type: 'Idle', icon: Earth, category: 'Real Estate', unlockSectorLevel: 17, levels: [ { level: 1, name: 'Suburban House', cost: 400, dpc_bonus: 0, dps_bonus: 4 }, { level: 2, name: 'Cul-de-Sac', cost: 720, dpc_bonus: 0, dps_bonus: 8 }, { level: 3, name: 'Housing Development', cost: 1296, dpc_bonus: 0, dps_bonus: 16 }, { level: 4, name: 'Master-Planned Suburb', cost: 2332, dpc_bonus: 0, dps_bonus: 32 }, { level: 5, 'name': 'The American Dream', cost: 4198, dpc_bonus: 0, dps_bonus: 64 } ] },
    { baseName: 'MixedUseDevelopment', type: 'Hybrid', icon: Building, category: 'Real Estate', unlockSectorLevel: 18, levels: [ { level: 1, name: 'Retail-Residential Mix', cost: 4500000, dpc_bonus: 2000, dps_bonus: 50000 }, { level: 2, name: 'Office-Retail-Residential Mix', cost: 8100000, dpc_bonus: 4000, dps_bonus: 100000 }, { level: 3, name: 'Live-Work-Play Complex', cost: 14580000, dpc_bonus: 8000, dps_bonus: 200000 }, { level: 4, name: 'Urban Village', cost: 26244000, dpc_bonus: 16000, dps_bonus: 400000 }, { level: 5, name: 'Self-Contained City Block', cost: 47239200, dpc_bonus: 32000, dps_bonus: 800000 } ] },
    { baseName: 'PrivateCity', type: 'Idle', icon: Building2, category: 'Real Estate', unlockSectorLevel: 19, levels: [ { level: 1, name: 'Charter City', cost: 90000000, dpc_bonus: 0, dps_bonus: 1000000 }, { level: 2, name: 'Corporate Enclave', cost: 162000000, dpc_bonus: 0, dps_bonus: 2000000 }, { level: 3, name: 'Special Economic Zone', cost: 291600000, dpc_bonus: 0, dps_bonus: 4000000 }, { level: 4, name: 'Autonomous City-State', cost: 524880000, dpc_bonus: 0, dps_bonus: 8000000 }, { level: 5, name: 'Sovereign Corporate Nation', cost: 944784000, dpc_bonus: 0, dps_bonus: 16000000 } ] },
    { baseName: 'ArtificialIsland', type: 'Hybrid', icon: Sailboat, category: 'Real Estate', unlockSectorLevel: 20, levels: [ { level: 1, name: 'Reclaimed Land', cost: 450000000, dpc_bonus: 200000, dps_bonus: 5000000 }, { level: 2, name: 'Floating Island', cost: 810000000, dpc_bonus: 400000, dps_bonus: 10000000 }, { level: 3, 'name': "Man-Made Archipelago", cost: 1458000000, dpc_bonus: 800000, dps_bonus: 20000000 }, { level: 4, name: 'Sea-Steading Nation', cost: 2624400000, dpc_bonus: 1600000, dps_bonus: 40000000 }, { level: 5, name: 'Mobile Ocean Metropolis', cost: 4723920000, dpc_bonus: 3200000, dps_bonus: 80000000 } ] },
];

const HEALTHCARE_ASSETS: AssetDef[] = [
    {
      baseName: 'Clinic',
      type: 'Click',
      icon: ClinicIcon,
      unlockSectorLevel: 1,
      category: 'Healthcare',
      levels: [
        { level: 1, name: 'Local Clinic', cost: 15, dpc_bonus: 1, dps_bonus: 0 },
        { level: 2, name: 'Specialist Clinic', cost: 28, dpc_bonus: 2, dps_bonus: 0 },
        { level: 3, name: 'Polyclinic', cost: 52, dpc_bonus: 4, dps_bonus: 0 },
        { level: 4, name: 'Medical Center', cost: 98, dpc_bonus: 8, dps_bonus: 0 },
        { level: 5, name: 'Advanced Diagnostics Center', cost: 180, dpc_bonus: 16, dps_bonus: 0 },
      ]
    },
    {
      baseName: 'Hospital',
      type: 'Idle',
      icon: HospitalIcon,
      unlockSectorLevel: 2,
      category: 'Healthcare',
      levels: [
        { level: 1, name: 'Community Hospital', cost: 200, dpc_bonus: 0, dps_bonus: 20 },
        { level: 2, name: 'City Hospital', cost: 380, dpc_bonus: 0, dps_bonus: 40 },
        { level: 3, name: 'University Hospital', cost: 720, dpc_bonus: 0, dps_bonus: 80 },
        { level: 4, name: 'Trauma Center', cost: 1350, dpc_bonus: 0, dps_bonus: 160 },
        { level: 5, name: 'National Medical Institute', cost: 2500, dpc_bonus: 0, dps_bonus: 320 },
      ]
    },
    {
      baseName: 'PharmacyLab',
      type: 'Hybrid',
      icon: PharmacyLabIcon,
      unlockSectorLevel: 3,
      category: 'Healthcare',
      levels: [
        { level: 1, name: 'Small Lab', cost: 800, dpc_bonus: 10, dps_bonus: 100 },
        { level: 2, name: 'Biotech Startup', cost: 1500, dpc_bonus: 20, dps_bonus: 200 },
        { level: 3, name: 'Research Institute', cost: 2800, dpc_bonus: 40, dps_bonus: 400 },
        { level: 4, name: 'Pharma Giant R&D', cost: 5200, dpc_bonus: 80, dps_bonus: 800 },
        { level: 5, name: 'Global Health Corp', cost: 9800, dpc_bonus: 160, dps_bonus: 1600 },
      ]
    },
    { baseName: 'AmbulanceService', type: 'Hybrid', icon: Ambulance, category: 'Healthcare', unlockSectorLevel: 4, levels: [ { level: 1, name: 'Ambulance', cost: 400, dpc_bonus: 5, dps_bonus: 40 }, { level: 2, name: 'Ambulance Fleet', cost: 700, dpc_bonus: 10, dps_bonus: 80 }, { level: 3, name: 'Air Ambulance', cost: 1300, dpc_bonus: 20, dps_bonus: 160 }, { level: 4, name: 'Emergency Response Team', cost: 2400, dpc_bonus: 40, dps_bonus: 320 }, { level: 5, name: 'Global Rescue Service', cost: 4500, dpc_bonus: 80, dps_bonus: 640 } ] },
    { baseName: 'HealthInsurance', type: 'Idle', icon: HandCoins, category: 'Healthcare', unlockSectorLevel: 5, levels: [ { level: 1, name: 'Local Insurer', cost: 2500, dpc_bonus: 0, dps_bonus: 250 }, { level: 2, name: 'Regional HMO', cost: 4500, dpc_bonus: 0, dps_bonus: 500 }, { level: 3, name: 'National Provider', cost: 8500, dpc_bonus: 0, dps_bonus: 1000 }, { level: 4, name: 'Global Insurance Corp', cost: 16000, dpc_bonus: 0, dps_bonus: 2000 }, { level: 5, name: 'Universal Healthcare System', cost: 30000, dpc_bonus: 0, dps_bonus: 4000 } ] },
    { baseName: 'SurgicalTeam', type: 'Click', icon: Stethoscope, category: 'Healthcare', unlockSectorLevel: 6, levels: [ { level: 1, name: 'Surgical Intern', cost: 4000, dpc_bonus: 300, dps_bonus: 0 }, { level: 2, name: 'Surgical Team', cost: 7200, dpc_bonus: 600, dps_bonus: 0 }, { level: 3, name: 'Chief of Surgery', cost: 13000, dpc_bonus: 1200, dps_bonus: 0 }, { level: 4, name: 'World-Renowned Surgeon', cost: 24000, dpc_bonus: 2400, dps_bonus: 0 }, { level: 5, name: 'Surgical Innovation Center', cost: 45000, dpc_bonus: 4800, dps_bonus: 0 } ] },
    { baseName: 'MedicalEquipment', type: 'Idle', icon: Microscope, category: 'Healthcare', unlockSectorLevel: 7, levels: [ { level: 1, name: 'Equipment Supplier', cost: 6000, dpc_bonus: 0, dps_bonus: 700 }, { level: 2, name: 'MRI Machine', cost: 11000, dpc_bonus: 0, dps_bonus: 1400 }, { level: 3, name: 'PET Scanner', cost: 20000, dpc_bonus: 0, dps_bonus: 2800 }, { level: 4, name: 'Da Vinci Robot', cost: 37000, dpc_bonus: 0, dps_bonus: 5600 }, { level: 5, name: 'Global Medical Tech', cost: 68000, dpc_bonus: 0, dps_bonus: 11200 } ] },
    { baseName: 'BiotechResearch', type: 'Click', icon: BotMessageSquare, category: 'Healthcare', unlockSectorLevel: 8, levels: [ { level: 1, name: 'Biotech Startup', cost: 18000, dpc_bonus: 1500, dps_bonus: 0 }, { level: 2, name: 'Genomic Sequencer', cost: 32000, dpc_bonus: 3000, dps_bonus: 0 }, { level: 3, name: 'Protein Folding AI', cost: 58000, dpc_bonus: 6000, dps_bonus: 0 }, { level: 4, name: 'CRISPR Lab', cost: 100000, dpc_bonus: 12000, dps_bonus: 0 }, { level: 5, name: 'Synthetic Biology Forge', cost: 180000, dpc_bonus: 24000, dps_bonus: 0 } ] },
    { baseName: 'Telemedicine', type: 'Hybrid', icon: Dna, category: 'Healthcare', unlockSectorLevel: 9, levels: [ { level: 1, name: 'Virtual Clinic', cost: 3500, dpc_bonus: 20, dps_bonus: 300 }, { level: 2, name: 'Telehealth Platform', cost: 6300, dpc_bonus: 40, dps_bonus: 600 }, { level: 3, name: 'Remote Monitoring', cost: 11000, dpc_bonus: 80, dps_bonus: 1200 }, { level: 4, name: 'AI Triage Bot', cost: 20000, dpc_bonus: 160, dps_bonus: 2400 }, { level: 5, name: 'Global Telehealth Network', cost: 36000, dpc_bonus: 320, dps_bonus: 4800 } ] },
    { baseName: 'PharmaConglomerate', type: 'Idle', icon: Brain, category: 'Healthcare', unlockSectorLevel: 10, levels: [ { level: 1, name: 'Generic Drug Mfr', cost: 120000, dpc_bonus: 0, dps_bonus: 15000 }, { level: 2, name: 'Branded Drug Mfr', cost: 220000, dpc_bonus: 0, dps_bonus: 30000 }, { level: 3, name: 'Blockbuster Drug', cost: 400000, dpc_bonus: 0, dps_bonus: 60000 }, { level: 4, name: 'Patent Portfolio', cost: 720000, dpc_bonus: 0, dps_bonus: 120000 }, { level: 5, name: 'Global Pharma Giant', cost: 1300000, dpc_bonus: 0, dps_bonus: 240000 } ] },
    { baseName: 'RoboticSurgery', type: 'Click', icon: Syringe, category: 'Healthcare', unlockSectorLevel: 11, levels: [ { level: 1, name: 'Robotic Surgical Arm', cost: 200000, dpc_bonus: 20000, dps_bonus: 0 }, { level: 2, name: 'Haptic Feedback System', cost: 360000, dpc_bonus: 40000, dps_bonus: 0 }, { level: 3, name: 'AI-Assisted Surgery', cost: 650000, dpc_bonus: 80000, dps_bonus: 0 }, { level: 4, name: 'Remote Surgery Suite', cost: 1200000, dpc_bonus: 160000, dps_bonus: 0 }, { level: 5, name: 'Autonomous Surgical Pod', cost: 2200000, dpc_bonus: 320000, dps_bonus: 0 } ] },
    { baseName: 'GeneTherapy', type: 'Idle', icon: Biohazard, category: 'Healthcare', unlockSectorLevel: 12, levels: [ { level: 1, name: 'Gene Editing Lab', cost: 350000, dpc_bonus: 0, dps_bonus: 40000 }, { level: 2, name: 'Viral Vector Production', cost: 630000, dpc_bonus: 0, dps_bonus: 80000 }, { level: 3, name: 'CAR-T Therapy', cost: 1100000, dpc_bonus: 0, dps_bonus: 160000 }, { level: 4, 'name': 'Bespoke Gene Treatments', cost: 2000000, dpc_bonus: 0, dps_bonus: 320000 }, { level: 5, name: 'Genetic Enhancement Clinic', cost: 3600000, dpc_bonus: 0, dps_bonus: 640000 } ] },
    { baseName: 'MedicalAI', type: 'Hybrid', icon: ShieldAlert, category: 'Healthcare', unlockSectorLevel: 13, levels: [ { level: 1, name: 'Diagnostic Algorithm', cost: 40000, dpc_bonus: 200, dps_bonus: 5000 }, { level: 2, name: 'Radiology AI', cost: 72000, dpc_bonus: 400, dps_bonus: 10000 }, { level: 3, name: 'Pathology AI', cost: 130000, dpc_bonus: 800, dps_bonus: 20000 }, { level: 4, name: 'Predictive Diagnosis', cost: 240000, dpc_bonus: 1600, dps_bonus: 40000 }, { level: 5, name: 'AI Chief of Medicine', cost: 450000, dpc_bonus: 3200, dps_bonus: 80000 } ] },
    { baseName: 'LongevityResearch', type: 'Idle', icon: BadgePlus, category: 'Healthcare', unlockSectorLevel: 14, levels: [ { level: 1, name: 'Anti-Aging Clinic', cost: 800000, dpc_bonus: 0, dps_bonus: 100000 }, { level: 2, name: 'Telomere Extension', cost: 1400000, dpc_bonus: 0, dps_bonus: 200000 }, { level: 3, name: 'Senolytics Research', cost: 2500000, dpc_bonus: 0, dps_bonus: 400000 }, { level: 4, 'name': 'Cellular Rejuvenation', cost: 4500000, dpc_bonus: 0, dps_bonus: 800000 }, { level: 5, name: 'Biological Immortality', cost: 8000000, dpc_bonus: 0, dps_bonus: 1600000 } ] },
    { baseName: 'GHO', type: 'Hybrid', icon: UserCheck, category: 'Healthcare', unlockSectorLevel: 15, levels: [ { level: 1, name: 'Humanitarian Aid Org', cost: 4000000, dpc_bonus: 30000, dps_bonus: 500000 }, { level: 2, name: 'Vaccine Development', cost: 7200000, dpc_bonus: 60000, dps_bonus: 1000000 }, { level: 3, name: 'Global Health Org', cost: 13000000, dpc_bonus: 120000, dps_bonus: 2000000 }, { level: 4, name: 'Planetary Health Council', cost: 24000000, dpc_bonus: 240000, dps_bonus: 4000000 }, { level: 5, 'name': 'Guardians of Life', cost: 45000000, dpc_bonus: 480000, dps_bonus: 8000000 } ] },
    { baseName: 'PersonalizedMedicine', type: 'Click', icon: TestTube2, category: 'Healthcare', unlockSectorLevel: 16, levels: [ { level: 1, name: 'Genetic Counseling', cost: 600000, dpc_bonus: 50000, dps_bonus: 0 }, { level: 2, name: 'Custom Drug Compounding', cost: 1100000, dpc_bonus: 100000, dps_bonus: 0 }, { level: 3, name: 'Personalized Treatment Plan', cost: 2000000, dpc_bonus: 200000, dps_bonus: 0 }, { level: 4, name: 'Bespoke Organ Printing', cost: 3600000, dpc_bonus: 400000, dps_bonus: 0 }, { level: 5, 'name': 'Genetic Perfection', cost: 6500000, dpc_bonus: 800000, dps_bonus: 0 } ] },
    { baseName: 'CryonicsFacility', type: 'Idle', icon: Workflow, category: 'Healthcare', unlockSectorLevel: 17, levels: [ { level: 1, name: 'Cryopreservation Service', cost: 2000000, dpc_bonus: 0, dps_bonus: 250000 }, { level: 2, name: 'Suspended Animation Pod', cost: 3600000, dpc_bonus: 0, dps_bonus: 500000 }, { level: 3, name: 'Cryo-Bank', cost: 6500000, dpc_bonus: 0, dps_bonus: 1000000 }, { level: 4, name: 'Revival Research Wing', cost: 12000000, dpc_bonus: 0, dps_bonus: 2000000 }, { level: 5, 'name': 'Future Insurance Corp', cost: 22000000, dpc_bonus: 0, dps_bonus: 4000000 } ] },
    { baseName: 'NanobotInjectors', type: 'Click', icon: Recycle, category: 'Healthcare', unlockSectorLevel: 18, levels: [ { level: 1, name: 'Diagnostic Nanobots', cost: 7000000, dpc_bonus: 1000000, dps_bonus: 0 }, { level: 2, name: 'Repair Nanobots', cost: 12000000, dpc_bonus: 2000000, dps_bonus: 0 }, { level: 3, name: 'Cellular Assemblers', cost: 22000000, dpc_bonus: 4000000, dps_bonus: 0 }, { level: 4, name: 'Cognitive Nanobots', cost: 40000000, dpc_bonus: 8000000, dps_bonus: 0 }, { level: 5, 'name': 'Nanite Swarm', cost: 72000000, dpc_bonus: 16000000, dps_bonus: 0 } ] },
    { baseName: 'PandemicResponse', type: 'Hybrid', icon: ShieldAlert, category: 'Healthcare', unlockSectorLevel: 19, levels: [ { level: 1, name: 'Epidemic Intel Team', cost: 900000, dpc_bonus: 10000, dps_bonus: 120000 }, { level: 2, name: 'Rapid Vaccine Dev', cost: 1600000, dpc_bonus: 20000, dps_bonus: 240000 }, { level: 3, name: 'Global Response Unit', cost: 2900000, dpc_bonus: 40000, dps_bonus: 480000 }, { level: 4, name: 'Bio-Containment Shield', cost: 5200000, dpc_bonus: 80000, dps_bonus: 960000 }, { level: 5, 'name': 'Planetary Defense System', cost: 9400000, dpc_bonus: 160000, dps_bonus: 1920000 } ] },
];

export const SECTORS: Sector[] = [
    { name: 'Finance', icon: Landmark, assets: FINANCE_ASSETS, isStartingSector: true },
    { name: 'Technology', icon: Cpu, assets: TECH_ASSETS, isStartingSector: true },
    { name: 'Agriculture', icon: Sprout, assets: AGRICULTURE_ASSETS, isStartingSector: true },
    { name: 'Corporate', icon: Building2, assets: CORPORATE_ASSETS, isStartingSector: true },
    { name: 'Real Estate', icon: Building2, assets: REAL_ESTATE_ASSETS, isStartingSector: true },
    { name: 'Healthcare', icon: HeartPulse, assets: HEALTHCARE_ASSETS, isStartingSector: true },
];

export const ASSET_DEFINITIONS: Record<string, AssetDef> = [
    ...FINANCE_ASSETS,
    ...TECH_ASSETS,
    ...AGRICULTURE_ASSETS,
    ...CORPORATE_ASSETS,
    ...REAL_ESTATE_ASSETS,
    ...HEALTHCARE_ASSETS,
].reduce((acc, def) => {
  acc[def.baseName] = def;
  return acc;
}, {} as Record<string, AssetDef>);


export const MOCK_NEWS: NewsEvent[] = [
    // Global Events
    { id: '1', headline: 'Global economic boom! All sectors are thriving.', effect: 'Bull Market', targetCategory: 'All', dpcMultiplier: 1.5, dpsMultiplier: 1.5 },
    { id: '2', headline: 'Market in panic as global recession fears mount.', effect: 'Crash', targetCategory: 'All', dpcMultiplier: 0.5, dpsMultiplier: 0.5 },
    { id: '3', headline: 'Unprecedented market stability leads to predictable but slow growth.', effect: 'Volatility', targetCategory: 'All', dpcMultiplier: 1, dpsMultiplier: 1 }, // Neutral event
    { id: '4', headline: 'Federal Reserve hints at cutting rates, market rallies.', effect: 'Bull Market', targetCategory: 'All', dpcMultiplier: 1.2, dpsMultiplier: 1.2 },

    // Tech Events
    { id: '5', headline: 'Tech stocks surge on new AI breakthrough!', effect: 'Bull Market', targetCategory: 'Technology', dpcMultiplier: 2, dpsMultiplier: 2 },
    { id: '6', headline: 'Major cybersecurity breach shakes confidence in the tech sector.', effect: 'Crash', targetCategory: 'Technology', dpcMultiplier: 0.6, dpsMultiplier: 0.6 },
    { id: '7', headline: 'Chip shortage crisis worsens, impacting all tech hardware production.', effect: 'Crash', targetCategory: 'Technology', dpcMultiplier: 0.8, dpsMultiplier: 0.8 },
    { id: '8', headline: 'Quantum computing milestone achieved, tech futures are bright!', effect: 'Bull Market', targetCategory: 'Technology', dpcMultiplier: 1.8, dpsMultiplier: 1.8 },
    
    // Finance Events
    { id: '9', headline: 'Unexpected regulations hit the banking sector hard.', effect: 'Crash', targetCategory: 'Finance', dpcMultiplier: 0.7, dpsMultiplier: 0.7 },
    { id: '10', headline: 'Deregulation in financial markets leads to a trading frenzy.', effect: 'Bull Market', targetCategory: 'Finance', dpcMultiplier: 1.7, dpsMultiplier: 1.7 },
    { id: '11', headline: 'Record-breaking quarter for investment funds.', effect: 'Bull Market', targetCategory: 'Finance', dpcMultiplier: 1.5, dpsMultiplier: 1.5 },
    { id: '12', headline: 'Scandal at major investment bank erodes trust in financial institutions.', effect: 'Crash', targetCategory: 'Finance', dpcMultiplier: 0.8, dpsMultiplier: 0.8 },

    // Agriculture Events
    { id: '13', headline: 'Government announces massive subsidies for agriculture.', effect: 'Bull Market', targetCategory: 'Agriculture', dpcMultiplier: 1.8, dpsMultiplier: 1.8 },
    { id: '14', headline: 'Global supply chain disruptions cause fertilizer prices to skyrocket.', effect: 'Crash', targetCategory: 'Agriculture', dpcMultiplier: 0.7, dpsMultiplier: 0.7 },
    { id: '15', headline: 'Breakthrough in crop genetics promises bumper harvests.', effect: 'Bull Market', targetCategory: 'Agriculture', dpcMultiplier: 1.6, dpsMultiplier: 1.6 },
    { id: '20', headline: 'Drought sweeping the farmlands, commodity prices skyrocket!', effect: 'Bull Market', targetCategory: 'Commodity', dpcMultiplier: 2.5, dpsMultiplier: 2.5 },
    { id: '21', headline: 'New trade deal opens up foreign markets for commodities.', effect: 'Bull Market', targetCategory: 'Commodity', dpcMultiplier: 1.5, dpsMultiplier: 1.8 },

    // Corporate Events
    { id: '16', headline: 'New report shows corporate profits at an all-time high.', effect: 'Bull Market', targetCategory: 'Corporate', dpcMultiplier: 1.4, dpsMultiplier: 1.4 },
    { id: '17', headline: 'Wave of antitrust lawsuits target major corporations.', effect: 'Crash', targetCategory: 'Corporate', dpcMultiplier: 0.75, dpsMultiplier: 0.75 },
    
    // Real Estate Events
    { id: '22', headline: 'Housing market booms as interest rates are slashed.', effect: 'Bull Market', targetCategory: 'Real Estate', dpcMultiplier: 1.9, dpsMultiplier: 1.9 },
    { id: '23', headline: 'Urban exodus causes city property values to plummet.', effect: 'Crash', targetCategory: 'Real Estate', dpcMultiplier: 0.6, dpsMultiplier: 0.6 },

    // Healthcare Events
    { id: '24', headline: 'Breakthrough drug discovery sends healthcare stocks soaring.', effect: 'Bull Market', targetCategory: 'Healthcare', dpcMultiplier: 2.2, dpsMultiplier: 2.2 },
    { id: '25', headline: 'Government announces healthcare spending cuts.', effect: 'Crash', targetCategory: 'Healthcare', dpcMultiplier: 0.7, dpsMultiplier: 0.7 },

    // Volatility events
    { id: '18', headline: 'Geopolitical tensions cause oil prices to skyrocket, creating market-wide volatility.', effect: 'Volatility', targetCategory: 'All', dpcMultiplier: 1.5, dpsMultiplier: 0.5 },
    { id: '19', headline: 'Crypto market collapse has ripple effects on tech and finance.', effect: 'Volatility', targetCategory: 'Technology', dpcMultiplier: 0.5, dpsMultiplier: 1.5 },
];


export function getAssetDetails(baseName: string, level: number) {
  const assetDef = ASSET_DEFINITIONS[baseName];
  if (!assetDef) return null;
  const levelDef = assetDef.levels.find(l => l.level === level);
  if (!levelDef) return null;
  return { ...levelDef, icon: assetDef.icon, type: assetDef.type, category: assetDef.category };
}
