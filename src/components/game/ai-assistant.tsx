"use client";

import React, { useState, useTransition } from 'react';
import { useGame } from '@/contexts/game-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

import { smartMergeSuggestions } from '@/ai/flows/smart-merge-suggestions';
import { riskManagementAdvisor } from '@/ai/flows/risk-management-advisor';
import { investmentDecisionAssistant } from '@/ai/flows/investment-decision-assistant';
import { MOCK_NEWS } from '@/lib/game-data';
import { useLanguage } from '@/contexts/language-context';

export default function AiAssistant() {
  const { grid, money, dpc, dps } = useGame();
  const { t, language } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const [mergeResult, setMergeResult] = useState('');
  const [riskResult, setRiskResult] = useState('');
  const [investmentResult, setInvestmentResult] = useState('');
  const [playerGoals, setPlayerGoals] = useState('');

  React.useEffect(() => {
    setPlayerGoals(t('playerGoalsPlaceholder'));
  }, [t]);


  const handleGetMergeSuggestions = () => {
    startTransition(async () => {
      setMergeResult('');
      const assetsString = JSON.stringify(grid.filter(Boolean).map(a => ({ name: a?.baseName, level: a?.level })));
      const gameStateString = JSON.stringify({ money, dpc, dps });
      const result = await smartMergeSuggestions({ assets: assetsString, gameState: gameStateString, language });
      setMergeResult(result.suggestions);
    });
  };
  
  const handleGetRiskAdvice = () => {
    startTransition(async () => {
      setRiskResult('');
      const currentAssets = JSON.stringify(grid.filter(Boolean).map(a => ({ name: a?.baseName, level: a?.level })));
      const marketConditions = MOCK_NEWS.slice(0, 3).map(n => n.headline).join(' ');
      const result = await riskManagementAdvisor({ currentAssets, marketConditions, playerGoals, language });
      setRiskResult(result.recommendation);
    });
  };

  const handleGetInvestmentAdvice = () => {
    startTransition(async () => {
        setInvestmentResult('');
        const marketEvents = MOCK_NEWS.slice(0, 3).map(n => n.headline).join(' ');
        const assetPerformance = "The player's assets are diversified across click and idle types.";
        const result = await investmentDecisionAssistant({ marketEvents, assetPerformance, playerMoney: money, language });
        const suggestionKey = language === 'es' ? 'Sugerencia de Inversión' : 'Investment Suggestion';
        const riskKey = language === 'es' ? 'Evaluación de Riesgo' : 'Risk Assessment';
        setInvestmentResult(`${suggestionKey}: ${result.investmentSuggestion}\n${riskKey}: ${result.riskAssessment}`);
    });
  };

  const LoadingSpinner = () => <Loader2 className="mr-2 h-4 w-4 animate-spin" />;

  const parsedMergeSuggestions = mergeResult
    .split('\n')
    .filter(s => s.trim() !== '' && !s.toLowerCase().includes("no good merge suggestions") && !s.toLowerCase().includes("no hay buenas sugerencias"));

  const parsedInvestment = investmentResult.split('\n').reduce((acc, line) => {
      const [key, ...valueParts] = line.split(': ');
      if (key && valueParts.length > 0) {
        const value = valueParts.join(': ');
        const normalizedKey = key.toLowerCase().trim().replace(/\s+/g, '');
        
        const suggestionKeys = [
            'investmentsuggestion', 
            'sugerenciadeinversión'
        ];
        const riskKeys = [
            'riskassessment',
            'evaluaciónderiesgo'
        ];

        if (suggestionKeys.includes(normalizedKey)) {
          acc['suggestion'] = value.trim();
        } else if (riskKeys.includes(normalizedKey)) {
          acc['risk'] = value.trim();
        }
      }
      return acc;
  }, {} as { suggestion?: string; risk?: string });


  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>{t('smartMergeSuggestionsTitle')}</CardTitle>
          <CardDescription>{t('smartMergeSuggestionsDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleGetMergeSuggestions} disabled={isPending} className="w-full">
            {isPending && !mergeResult && <LoadingSpinner />}
            {t('suggestMergesButton')}
          </Button>
          {mergeResult && (
            <div className="mt-4 space-y-3 text-sm">
            {parsedMergeSuggestions.length > 0 ? (
                parsedMergeSuggestions.map((suggestion, i) => {
                    const separator = language === 'es' ? 'porque' : 'because';
                    const parts = suggestion.match(new RegExp(`(.+) \\+ (.+) => (.+) ${separator} (.+)`));

                    if (!parts) return <p key={i} className="font-mono text-xs p-3 bg-muted/50 rounded-lg border">{suggestion}</p>;
                    
                    const [, asset1, asset2, result, reason] = parts.map(p => p.trim());
                    return (
                        <div key={i} className="p-3 rounded-lg bg-muted/50 border">
                            <div className="flex flex-wrap items-center gap-2 font-semibold">
                                <Badge variant="secondary">{asset1}</Badge>
                                <span>+</span>
                                <Badge variant="secondary">{asset2}</Badge>
                                <span>→</span>
                                <Badge>{result}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1.5">{reason}</p>
                        </div>
                    )
                })
            ) : (
                <p className="text-muted-foreground p-3 bg-muted/50 rounded-lg border">{mergeResult}</p>
            )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('riskManagementAdvisorTitle')}</CardTitle>
          <CardDescription>{t('riskManagementAdvisorDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="goals">{t('yourGoalsLabel')}</Label>
            <Textarea placeholder={t('playerGoalsPlaceholder')} id="goals" value={playerGoals} onChange={(e) => setPlayerGoals(e.target.value)} />
          </div>
          <Button onClick={handleGetRiskAdvice} disabled={isPending} className="w-full">
            {isPending && !riskResult && <LoadingSpinner />}
            {t('getRiskAdviceButton')}
          </Button>
          {riskResult && <p className="mt-4 text-sm text-muted-foreground bg-muted p-3 rounded-md border">{riskResult}</p>}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>{t('investmentAssistantTitle')}</CardTitle>
          <CardDescription>{t('investmentAssistantDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleGetInvestmentAdvice} disabled={isPending} className="w-full">
            {isPending && !investmentResult && <LoadingSpinner />}
            {t('findInvestmentsButton')}
          </Button>
          {investmentResult && (parsedInvestment.suggestion || parsedInvestment.risk) && (
            <div className="mt-4 space-y-3 text-sm p-3 bg-muted/so rounded-lg border">
                {parsedInvestment.suggestion && <div>
                    <h4 className="font-semibold text-foreground">{t('investmentSuggestion')}</h4>
                    <p className="text-muted-foreground">{parsedInvestment.suggestion}</p>
                </div>}
                {parsedInvestment.risk && <div>
                    <h4 className="font-semibold text-foreground">{t('riskAssessment')}</h4>
                    <p className="text-muted-foreground">{parsedInvestment.risk}</p>
                </div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
