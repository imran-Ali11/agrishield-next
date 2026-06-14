'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Leaf, Bug, TrendingUp } from 'lucide-react';
import type { CropWithRelations } from '@/types';

export default function CropCard({ crop }: { crop: CropWithRelations }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-green-900 text-xl">{crop.nameEn}</h3>
            <p className="text-green-700 text-base font-medium" style={{ fontFamily: 'serif' }}>
              {crop.nameUr}
            </p>
            <p className="text-xs text-gray-500 italic mt-0.5">{crop.scientificName}</p>
          </div>
          <span className="text-3xl">🌾</span>
        </div>
      </div>

      {/* Core info */}
      <div className="p-5 grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Sowing</div>
          <div className="text-gray-700 font-medium">{crop.sowingTime}</div>
        </div>
        <div>
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Harvesting</div>
          <div className="text-gray-700 font-medium">{crop.harvestingTime}</div>
        </div>
        <div className="col-span-2">
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Water Requirement</div>
          <div className="text-gray-700">{crop.waterRequirement}</div>
        </div>
        <div className="col-span-2">
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Expected Yield</div>
          <div className="text-green-700 font-semibold">{crop.expectedYield}</div>
        </div>
      </div>

      {/* Market rates */}
      {crop.marketRates.length > 0 && (
        <div className="px-5 pb-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wide mb-2">
            <TrendingUp size={12} />
            Market Rates
          </div>
          <div className="flex flex-wrap gap-2">
            {crop.marketRates.map((r) => (
              <span key={r.id} className="bg-amber-50 border border-amber-100 rounded-lg px-2.5 py-1 text-xs">
                <span className="font-semibold text-amber-800">{r.marketCity}</span>
                <span className="text-amber-600"> — Rs {r.pricePerMaund}/maund</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Expand toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-1.5 py-3 text-sm text-green-700 hover:bg-green-50 transition-colors border-t border-gray-100"
      >
        {expanded ? (
          <>Hide Details <ChevronUp size={16} /></>
        ) : (
          <>Fertilizers & Diseases <ChevronDown size={16} /></>
        )}
      </button>

      {/* Expanded section */}
      {expanded && (
        <div className="border-t border-gray-100 p-5 space-y-4 bg-gray-50">
          {/* Fertilizers */}
          {crop.fertilizers.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 font-semibold text-green-800 mb-2 text-sm">
                <Leaf size={15} />
                Fertilizers
              </div>
              <ul className="space-y-1.5">
                {crop.fertilizers.map((f) => (
                  <li key={f.id} className="text-xs text-gray-700 bg-white rounded-lg p-2.5 border border-gray-100">
                    <span className="font-medium text-green-700">{f.name}</span>
                    <span className="text-gray-500"> — {f.quantityPerAcre}</span>
                    <br />
                    <span className="text-gray-500">{f.applicationStage}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Diseases */}
          {crop.diseases.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 font-semibold text-red-700 mb-2 text-sm">
                <Bug size={15} />
                Common Diseases
              </div>
              <ul className="space-y-1.5">
                {crop.diseases.map((d) => (
                  <li key={d.id} className="text-xs text-gray-700 bg-white rounded-lg p-2.5 border border-red-50">
                    <span className="font-medium text-red-700">{d.name}</span>
                    <br />
                    <span className="text-gray-600">Symptoms: {d.symptoms}</span>
                    <br />
                    <span className="text-green-700">Treatment: {d.recommendedTreatment}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
