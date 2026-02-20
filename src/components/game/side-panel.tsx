"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Upgrades from './upgrades';
import AiAssistant from './ai-assistant';
import Settings from './settings';
import { BrainCircuit, ChevronsUp, SettingsIcon, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import PrestigeShop from './prestige-shop';

export default function SidePanel() {
  const { t } = useLanguage();
  return (
    <Card className="h-full">
      <CardContent className="p-0 h-full">
        <Tabs defaultValue="upgrades" className="h-full flex flex-col">
          <TabsList className="m-2 grid w-[calc(100%-1rem)] grid-cols-4">
            <TabsTrigger value="upgrades"><ChevronsUp className="mr-2 h-4 w-4"/>{t('upgrades')}</TabsTrigger>
            <TabsTrigger value="prestige"><Star className="mr-2 h-4 w-4"/>{t('prestige')}</TabsTrigger>
            <TabsTrigger value="ai"><BrainCircuit className="mr-2 h-4 w-4"/>{t('aiAssistant')}</TabsTrigger>
            <TabsTrigger value="settings"><SettingsIcon className="mr-2 h-4 w-4"/>{t('settings')}</TabsTrigger>
          </TabsList>
          <TabsContent value="upgrades" className="flex-grow p-2 pt-0 mt-0 overflow-y-auto">
            <Upgrades />
          </TabsContent>
           <TabsContent value="prestige" className="flex-grow p-2 pt-0 mt-0 overflow-y-auto">
            <PrestigeShop />
          </TabsContent>
          <TabsContent value="ai" className="flex-grow p-2 pt-0 mt-0 overflow-y-auto">
            <AiAssistant />
          </TabsContent>
          <TabsContent value="settings" className="flex-grow p-2 pt-0 mt-0 overflow-y-auto">
            <Settings />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
