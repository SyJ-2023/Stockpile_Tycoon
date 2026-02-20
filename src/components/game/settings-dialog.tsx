"use client";

import React, { useCallback, useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { useLanguage } from '@/contexts/language-context';
import { useSettings } from '@/contexts/settings-context';
import { Expand, Shrink, Volume1, Volume2, VolumeX } from 'lucide-react';

interface SettingsDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
}

export default function SettingsDialog({ isOpen, onOpenChange }: SettingsDialogProps) {
  const { language, setLanguage, t } = useLanguage();
  const { settings, setVolume, setNotifications } = useSettings();
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleFullScreenToggle = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);
  
  useEffect(() => {
    const onFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullScreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullScreenChange);
  }, []);

  const getVolumeIcon = () => {
    if (settings.volume === 0) return <VolumeX className="h-5 w-5 text-muted-foreground" />;
    if (settings.volume < 50) return <Volume1 className="h-5 w-5 text-muted-foreground" />;
    return <Volume2 className="h-5 w-5 text-muted-foreground" />;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('settings')}</DialogTitle>
          <DialogDescription>{t('settingsDescription')}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="language-select">{t('language')}</Label>
            <Select value={language} onValueChange={(value) => setLanguage(value as 'es' | 'en')}>
              <SelectTrigger id="language-select" className="w-[180px]">
                <SelectValue placeholder={t('changeLanguage')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="fullscreen-toggle">{t('fullscreen')}</Label>
            <Button id="fullscreen-toggle" variant="outline" size="icon" onClick={handleFullScreenToggle}>
              {isFullScreen ? <Shrink className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
            </Button>
          </div>
           <div className="space-y-3">
            <Label htmlFor="volume-slider">{t('volume')}</Label>
            <div className="flex items-center gap-4">
              {getVolumeIcon()}
              <Slider
                id="volume-slider"
                min={0}
                max={100}
                step={1}
                value={[settings.volume]}
                onValueChange={(value) => setVolume(value[0])}
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="notifications-toggle" className="flex flex-col gap-1">
              <span>{t('notifications')}</span>
              <span className="font-normal text-xs text-muted-foreground">{t('notificationsDescription')}</span>
            </Label>
            <Switch
              id="notifications-toggle"
              checked={settings.notifications}
              onCheckedChange={setNotifications}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>{t('close')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
