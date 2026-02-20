"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/button';
import SettingsDialog from './settings-dialog';
import { useLanguage } from '@/contexts/language-context';

export default function Settings() {
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const { t } = useLanguage();

  return (
    <>
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>{t('settings')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setIsSettingsOpen(true)} className="w-full">
              {t('openSettings')}
            </Button>
          </CardContent>
        </Card>
      </div>
      <SettingsDialog isOpen={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </>
  );
}
