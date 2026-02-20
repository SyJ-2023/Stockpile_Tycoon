"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/language-context';
import type { Sector } from '@/lib/types';
import { DollarSign, Zap, TrendingUp, Shield, Percent } from 'lucide-react';

const benefitIcons: { [key: string]: React.FC<any> } = {
    hybrid: Zap,
    dps: TrendingUp,
    dpc: DollarSign,
    cost: Shield,
    default: Percent,
};

interface SectorCardProps {
    sector: Sector;
    onSelect: (sector: Sector) => void;
    index: number;
    icon: React.ComponentType;
}

export default function SectorCard({ sector, onSelect, index, icon: Icon }: SectorCardProps) {
    const { t } = useLanguage();

    const baseClasses = "h-full flex flex-col cursor-pointer group relative overflow-hidden transition-all duration-300 ease-in-out transform hover:-translate-y-2";
    
    const sectorStyles: { [key: string]: { card: string; iconContainer: string; title: string, description: string, pattern: React.ReactNode }} = {
        Finance: {
            card: "border-blue-500/30 bg-blue-950/70 hover:shadow-blue-500/20",
            iconContainer: "text-blue-300 bg-blue-500/10",
            title: "text-blue-200",
            description: "text-blue-300/80",
            pattern: <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] opacity-50 transition-opacity duration-300 group-hover:opacity-100" />,
        },
        Technology: {
            card: "border-cyan-500/30 bg-cyan-950/70 hover:shadow-cyan-500/20",
            iconContainer: "text-cyan-300 bg-cyan-500/10",
            title: "text-cyan-200",
            description: "text-cyan-300/80",
            pattern: <div className="absolute inset-0 bg-[linear-gradient(theme(colors.cyan.950)_1px,transparent_1px),linear-gradient(to_right,theme(colors.cyan.950)_1px,theme(colors.cyan.950/0)_1px)] bg-[size:2rem_2rem] opacity-20 group-hover:opacity-40 transition-opacity" />,
        },
        Agriculture: {
            card: "border-green-500/30 bg-green-950/70 hover:shadow-green-500/20",
            iconContainer: "text-green-300 bg-green-500/10",
            title: "text-green-200",
            description: "text-green-300/80",
            pattern: <div className="absolute inset-0 opacity-10 [mask-image:radial-gradient(ellipse_100%_50%_at_50%_0%,#000_70%,transparent_110%)] bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2280%22%20height%3D%2280%22%20viewBox%3D%220%200%2080%2080%22%3E%3Cg%20fill%3D%22%2322c55e%22%20fill-opacity%3D%220.4%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M11%200l5%205-1%201-5-5L11%200zM10%2010l5-5%201%201-5%205-1-1zM0%2010l5-5%201%201-5%205-1-1zM5%2020l5-5%201%201-5%205-1-1z%22/%3E%3C/g%3E%3C/svg%3E')]" />,
        },
        Corporate: {
            card: "border-slate-500/30 bg-slate-900/80 hover:shadow-slate-500/20",
            iconContainer: "text-slate-300 bg-slate-500/10",
            title: "text-slate-200",
            description: "text-slate-300/80",
            pattern: <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#334155,transparent)] opacity-20 group-hover:opacity-30 transition-opacity" />,
        },
        'Real Estate': {
            card: "border-orange-500/30 bg-orange-950/70 hover:shadow-orange-500/20",
            iconContainer: "text-orange-300 bg-orange-500/10",
            title: "text-orange-200",
            description: "text-orange-300/80",
            pattern: <div className="absolute inset-0 h-full w-full bg-transparent bg-[linear-gradient(to_right,theme(colors.orange.950/50)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.orange.950/50)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />,
        },
        Healthcare: {
            card: "border-red-500/30 bg-red-950/70 hover:shadow-red-500/20",
            iconContainer: "text-red-300 bg-red-500/10",
            title: "text-red-200",
            description: "text-red-300/80",
            pattern: <div className="absolute top-1/2 left-1/2 w-3/4 h-3/4 -translate-x-1/2 -translate-y-1/2 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22currentColor%22%20stroke-width=%220.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%20class=%22text-red-500/20%22%3E%3Cpath%20d=%22M20.84%204.61a5.5%205.5%200%200%200-7.78%200L12%205.67l-1.06-1.06a5.5%205.5%200%200%200-7.78%207.78l1.06%201.06L12%2017.23l7.78-7.78%201.06-1.06a5.5%205.5%200%200%200%200-7.78z%22/%3E%3C/svg%3E')] bg-no-repeat bg-center opacity-30 group-hover:scale-110 transition-transform" />,
        },
    };
    
    const styles = sectorStyles[sector.name] || sectorStyles['Corporate'];
    const benefits = t(`sectors.${sector.name}.benefits`, { returnObjects: true }) as Array<{ icon: string; text: string }>;

    return (
        <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
            onClick={() => onSelect(sector)}
        >
            <Card className={cn(baseClasses, "shadow-xl border-2 backdrop-blur-sm", styles.card)}>
                {styles.pattern}
                <CardHeader className="text-center items-center z-10 pb-4">
                    <motion.div 
                        className={cn("p-0 rounded-xl mb-4 shadow-lg flex items-center justify-center")}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        <Icon />
                    </motion.div>
                    <CardTitle className={cn("text-2xl font-bold tracking-tight", styles.title)}>
                        {t(`sectors.${sector.name}.name`)}
                    </CardTitle>
                    <CardDescription className={cn("text-balance text-sm", styles.description)}>
                        {t(`sectors.${sector.name}.description`)}
                    </CardDescription>
                </CardHeader>
                <CardContent className="z-10 p-4 pt-0 flex-grow flex flex-col justify-end">
                    <Accordion type="single" collapsible className="w-full" onClick={(e) => e.stopPropagation()}>
                      <AccordionItem value="benefits" className="border-none">
                        <AccordionTrigger className="text-sm font-semibold text-primary hover:no-underline justify-center p-2 rounded-md hover:bg-black/20">
                          {t('viewExclusiveBenefits')}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="mt-2 space-y-2 text-left p-3 rounded-lg bg-black/30 border border-white/10">
                            {Array.isArray(benefits) && benefits.map((benefit, i: number) => {
                              const BenefitIcon = benefitIcons[benefit.icon] || benefitIcons.default;
                              return (
                                <div key={i} className="flex items-start gap-2">
                                  <BenefitIcon className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                                  <p className="text-xs text-muted-foreground">{benefit.text}</p>
                                </div>
                              );
                            })}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>
        </motion.div>
    );
};