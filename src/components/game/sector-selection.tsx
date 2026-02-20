
"use client";

import { motion } from 'framer-motion';
import type { Sector } from '@/lib/types';
import { SECTORS } from '@/lib/game-data';
import { useLanguage } from '@/contexts/language-context';
import SectorCard from './sector-card';
import { 
  IconFinanzas, 
  IconTecnologia, 
  IconAgricultura, 
  IconCorporativo, 
  IconInmobiliario, 
  IconSanidad 
} from '@/components/icons';
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';

interface SectorSelectionProps {
  onSectorSelected: (sector: Sector) => void;
  onBack: () => void;
}

const sectorIcons: { [key: string]: React.ComponentType } = {
  'Finance': IconFinanzas,
  'Technology': IconTecnologia,
  'Agriculture': IconAgricultura,
  'Corporate': IconCorporativo,
  'Real Estate': IconInmobiliario,
  'Healthcare': IconSanidad,
};

export default function SectorSelection({ onSectorSelected, onBack }: SectorSelectionProps) {
  const { t } = useLanguage();

  const handleSelect = (sector: Sector) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('initialSector', sector.name);
    }
    onSectorSelected(sector);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl"
      >
        <div className="text-center p-8 pb-4 md:pb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tighter">
              {t('selectYourStartingSector')}
            </h1>
            <p className="text-muted-foreground mt-2 font-medium max-w-2xl mx-auto">
              {t('sectorSelectionDescription')}
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS.filter(s => s.isStartingSector).map((sector, index) => (
              <SectorCard 
                key={sector.name} 
                sector={sector} 
                onSelect={handleSelect} 
                index={index}
                icon={sectorIcons[sector.name]}
              />
            ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8"
      >
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al Menú
        </Button>
      </motion.div>
    </div>
  );
}
