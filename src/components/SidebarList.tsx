/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Etablissement } from '../types';
import { MapPin, Landmark, HelpCircle, Eye, ShieldAlert, ChevronRight, Sparkles, Building2, Stethoscope, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarListProps {
  establishments: Etablissement[];
  selectedId: string | null;
  onSelectEstablishment: (establishment: Etablissement) => void;
}

// DICTIONNAIRE DE STYLES SCALABLE
// Pour ajouter une nouvelle spécialité, il suffit d'ajouter une ligne ici !
const CATEGORY_STYLES: Record<string, { bg: string, text: string, border: string, icon: React.ElementType }> = {
  "Clinique Privée": { bg: "bg-blue-50", text: "text-blue-800", border: "border-blue-200", icon: Building2 },
  "Ophtalmologie": { bg: "bg-emerald-50", text: "text-emerald-800", border: "border-emerald-200", icon: Eye },
  "Dermatologie": { bg: "bg-purple-50", text: "text-purple-800", border: "border-purple-200", icon: Sparkles },
  "Cabinet Médical": { bg: "bg-indigo-50", text: "text-indigo-800", border: "border-indigo-200", icon: Stethoscope },
  "Centre de Santé": { bg: "bg-rose-50", text: "text-rose-800", border: "border-rose-200", icon: Activity },
  "default": { bg: "bg-slate-50", text: "text-slate-800", border: "border-slate-200", icon: MapPin }
};

export default function SidebarList({
  establishments,
  selectedId,
  onSelectEstablishment
}: SidebarListProps) {
  
  // Fonction universelle de récupération de style
  const getStyle = (category: string) => {
    return CATEGORY_STYLES[category] || CATEGORY_STYLES["default"];
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header of Sidebar List */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <span>RÉSULTATS</span>
            <span className="px-2 py-0.5 bg-slate-900 text-white rounded-md text-[10px] font-black">
              {establishments.length}
            </span>
          </h2>
          <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Établissements correspondants</p>
        </div>
        <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
          TRI PAR PERTINENCE
        </div>
      </div>

      {/* List container */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[600px] lg:max-h-none scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        <AnimatePresence initial={false}>
          {establishments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 text-center"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-slate-50 rounded-full text-slate-400 border border-slate-100">
                  <MapPin className="h-6 w-6" />
                </div>
              </div>
              <h3 className="text-xs font-black uppercase text-slate-700">Aucun établissement</h3>
              <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] mx-auto font-semibold leading-relaxed">
                Essayez de modifier vos critères de recherche ou de changer de ville.
              </p>
            </motion.div>
          ) : (
            establishments.map((etab) => {
              const isSelected = etab.id === selectedId;
              const style = getStyle(etab.categorie);
              const Icon = style.icon;

              return (
                <motion.div
                  key={etab.id}
                  id={`etab-item-${etab.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`p-4 transition-all duration-150 cursor-pointer text-left relative ${
                    isSelected
                      ? "bg-slate-50 border-l-4 border-slate-900 shadow-sm"
                      : "hover:bg-slate-50/50 border-l-4 border-transparent"
                  }`}
                  onClick={() => onSelectEstablishment(etab)}
                >
                  <div className="flex flex-col gap-1.5">
                    
                    {/* Category Label */}
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}`}>
                        <Icon className="h-3 w-3 mr-1" />
                        {etab.categorie}
                      </span>
                      <ChevronRight className={`h-4 w-4 transition-transform ${isSelected ? 'text-blue-500 translate-x-1' : 'text-slate-300'}`} />
                    </div>

                    {/* Establishment Name */}
                    <h3 className={`text-xs font-black tracking-tight leading-snug transition-colors ${
                      isSelected ? "text-slate-950 text-sm" : "text-slate-800"
                    }`}>
                      {etab.nom}
                    </h3>

                    {/* Location Info (Sécurisé avec vérification du quartier) */}
                    <div className="flex items-start gap-1 text-[11px] text-slate-500 leading-normal">
                      <MapPin className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
                      <div>
                        {etab.quartier ? (
                          <><span className="font-bold text-slate-800">{etab.quartier}</span>, </>
                        ) : null}
                        {etab.ville}
                        
                        <p className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[230px]" title={etab.adresse}>
                          {etab.adresse}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}