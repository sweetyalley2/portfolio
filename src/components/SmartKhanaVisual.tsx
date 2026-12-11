import React, { useState } from 'react';
import { Cloud, Layers, Truck, Package, Check, Activity, ShieldCheck } from 'lucide-react';

interface StageRecord {
  label: string;
  icon: React.ReactNode;
  status: string;
  soqlObject: string;
  batchId: string;
  metric: string;
  ruleLabel: string;
}

const STAGES: StageRecord[] = [
  {
    label: 'Inventory',
    icon: <Package className="w-3.5 h-3.5" />,
    status: 'Verified',
    soqlObject: 'Object: Food_Inventory__c',
    batchId: '#SK-98014',
    metric: '2,400 Units',
    ruleLabel: 'Threshold Check',
  },
  {
    label: 'Requests',
    icon: <Activity className="w-3.5 h-3.5" />,
    status: 'Validated',
    soqlObject: 'Object: Community_Request__c',
    batchId: '#SK-98029',
    metric: '18 Requests',
    ruleLabel: 'Auto-Approved',
  },
  {
    label: 'Allocation',
    icon: <Layers className="w-3.5 h-3.5" />,
    status: 'In Progress',
    soqlObject: 'Object: Food_Allocation__c',
    batchId: '#SK-98042',
    metric: '1,250 Meals',
    ruleLabel: 'Rules Applied',
  },
  {
    label: 'Distribution',
    icon: <Truck className="w-3.5 h-3.5" />,
    status: 'Scheduled',
    soqlObject: 'Object: Delivery_Route__c',
    batchId: '#SK-98055',
    metric: '6 Active Routes',
    ruleLabel: 'Route Verified',
  },
];

export const SmartKhanaVisual: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(2);
  const current = STAGES[activeStage];

  return (
    <div className="w-full h-full bg-[#090f1b] rounded-xl border border-white/10 p-4 sm:p-5 flex flex-col justify-between select-none text-[#f4f1ea]">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-5 h-5 rounded bg-[#7eb2ff]/15 border border-[#7eb2ff]/30 flex items-center justify-center text-[#7eb2ff] shrink-0">
            <Cloud className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-mono font-semibold text-[#f4f1ea] truncate">
            SmartKhana Workflow Engine
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/12 border border-emerald-400/25 text-[11px] font-mono text-emerald-300 shrink-0">
          <ShieldCheck className="w-3 h-3" />
          <span>Apex Active</span>
        </div>
      </div>

      <div className="my-3 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STAGES.map((stg, idx) => {
            const isSelected = activeStage === idx;
            return (
              <button
                key={stg.label}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#152138] border-[#7eb2ff]/60 shadow-md'
                    : 'bg-[#0e1524] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between text-[#7eb2ff] mb-1">
                  {stg.icon}
                  <span className="text-[10px] font-mono text-[#7c8da8]">0{idx + 1}</span>
                </div>
                <div className="text-xs font-bold text-[#f4f1ea] truncate">{stg.label}</div>
                <div className="text-[10px] font-mono text-[#94a3be] mt-0.5">{stg.status}</div>
              </button>
            );
          })}
        </div>

        <div className="bg-[#0e1524] rounded-lg p-3 border border-white/10 font-mono text-xs text-[#f4f1ea] space-y-2">
          <div className="flex items-center justify-between text-[11px] text-[#8394b0] pb-1.5 border-b border-white/10">
            <span className="truncate">{current.soqlObject}</span>
            <span className="text-emerald-300 font-medium shrink-0">SOQL: 200 OK</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-[#7c8da8] block text-[9px] uppercase">Batch ID</span>
              <span className="text-[#f4f1ea] font-semibold">{current.batchId}</span>
            </div>
            <div>
              <span className="text-[#7c8da8] block text-[9px] uppercase">Tracked Units</span>
              <span className="text-[#e89b6c] font-semibold">{current.metric}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[#7c8da8] block text-[9px] uppercase">Validation Flow</span>
              <span className="text-emerald-300 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> {current.ruleLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-[11px] font-mono text-[#8394b0]">
        <span>Salesforce Architecture</span>
        <span>Flows &amp; Apex</span>
      </div>
    </div>
  );
};
