/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Building2, Eye, MapPin, Layers, Globe, Activity, Sparkles } from 'lucide-react';
import { KpiData } from '../types';
import { motion } from 'motion/react';

// NOUVEAU : Ajout de la prop `villeName` optionnelle pour la scalabilité
interface KpiSectionProps {
  kpis: KpiData;
  villeName?: string; 
}

export default function KpiSection({ kpis, villeName }: KpiSectionProps) {
  // Génération dynamique des cartes en fonction du contexte (villeName)
  const cards = [
    {
      id: "kpi-total",
      label: "Établissements",
      value: kpis.totalEtablissements.toLocaleString('fr-FR'),
      icon: Activity,
      textColor: "text-blue-600",
      iconColor: "text-blue-500",
      desc: villeName ? `À ${villeName}` : "Cartographiés"
    },
    {
      id: "kpi-quartiers",
      label: "Secteurs",
      value: kpis.totalQuartiers.toLocaleString('fr-FR'),
      icon: MapPin,
      textColor: "text-slate-800",
      iconColor: "text-amber-500",
      desc: "Quartiers couverts"
    },
    {
      id: "kpi-villes",
      label: "Réseau",
      value: kpis.totalVilles.toLocaleString('fr-FR'),
      icon: Globe,
      textColor: "text-slate-800",
      iconColor: "text-emerald-500",
      desc: kpis.totalVilles > 1 ? "Villes analysées" : "Ville analysée"
    },
    {
      id: "kpi-cliniques",
      label: "Cliniques",
      value: kpis.totalCliniques.toLocaleString('fr-FR'),
      icon: Building2,
      textColor: "text-emerald-600",
      iconColor: "text-emerald-500",
      desc: "Infrastructures"
    },
    {
      id: "kpi-ophtalmologues",
      label: "Ophtalmo",
      value: kpis.totalOphtalmologues.toLocaleString('fr-FR'),
      icon: Eye,
      textColor: "text-orange-500",
      iconColor: "text-orange-500",
      desc: "Spécialistes vision"
    },
    {
      id: "kpi-dermatologues",
      label: "Dermato",
      value: kpis.totalDermatologues.toLocaleString('fr-FR'),
      icon: Sparkles,
      textColor: "text-purple-600",
      iconColor: "text-purple-500",
      desc: "Spécialistes peau"
    }
  ];

  return (
    <div id="kpi-grid" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-200 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <motion.div
            key={card.id}
            id={card.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ backgroundColor: "rgba(241, 245, 249, 0.4)" }}
            className="flex-1 p-5 text-center flex flex-col justify-between min-h-[110px] transition-colors"
          >
            <div>
              <div className="text-[10px] uppercase font-black tracking-widest text-slate-400">
                {card.label}
              </div>
              <div className={`text-3xl font-black ${card.textColor} tracking-tight leading-none mt-2`}>
                {card.value}
              </div>
            </div>
            
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-semibold">
              <IconComponent className={`h-3 w-3 ${card.iconColor}`} />
              <span className="truncate max-w-full">{card.desc}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}