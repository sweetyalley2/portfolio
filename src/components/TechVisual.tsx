import React, { useState } from 'react';
import { Terminal, Database, Server } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TechVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stack' | 'api' | 'apex'>('stack');

  return (
    <div className="w-full select-none">
      <div className="card-box rounded-2xl p-4 sm:p-5 overflow-hidden relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7eb2ff]/45 to-transparent" />

        {/* Header & Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-theme">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="flex items-center gap-1 shrink-0">
              <div className="w-2 h-2 rounded-full bg-rose-400/60" />
              <div className="w-2 h-2 rounded-full bg-amber-300/60" />
              <div className="w-2 h-2 rounded-full bg-emerald-400/60" />
            </div>
            <span className="ml-1.5 text-[11px] font-mono text-theme-muted flex items-center gap-1.5 truncate">
              <Terminal className="w-3.5 h-3.5 text-theme-accent shrink-0" />
              <span className="truncate">engineer-overview.ts</span>
            </span>
          </div>

          <div className="flex items-center gap-1 bg-theme-card-subtle p-1 rounded-lg border border-theme shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('stack')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                activeTab === 'stack'
                  ? 'bg-accent-subtle text-theme-accent font-semibold border border-theme'
                  : 'text-theme-secondary hover:text-theme-primary'
              }`}
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('api')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                activeTab === 'api'
                  ? 'bg-accent-subtle text-theme-accent font-semibold border border-theme'
                  : 'text-theme-secondary hover:text-theme-primary'
              }`}
            >
              API.ts
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('apex')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                activeTab === 'apex'
                  ? 'bg-accent-subtle text-theme-accent font-semibold border border-theme'
                  : 'text-theme-secondary hover:text-theme-primary'
              }`}
            >
              Salesforce
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="font-mono text-xs leading-relaxed min-h-[178px] overflow-x-auto text-theme-primary">
          <AnimatePresence mode="wait">
            {activeTab === 'stack' && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="space-y-1"
              >
                <div>
                  <span className="text-[#7eb2ff]">const</span>{' '}
                  <span className="text-[#e89b6c]">engineer</span> = {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-theme-muted">name:</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-300">'Sweety Alley'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-theme-muted">primaryRole:</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-300">
                    'Frontend &amp; Software Developer'
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-theme-muted">focus:</span> [
                  <span className="text-amber-700 dark:text-amber-200">'Frontend'</span>,{' '}
                  <span className="text-amber-700 dark:text-amber-200">'Backend'</span>,{' '}
                  <span className="text-amber-700 dark:text-amber-200">'Cloud'</span>],
                </div>
                <div className="pl-4">
                  <span className="text-theme-muted">languages:</span> [
                  <span className="text-theme-primary">'TypeScript'</span>,{' '}
                  <span className="text-theme-primary">'JavaScript'</span>,{' '}
                  <span className="text-theme-primary">'Java'</span>,{' '}
                  <span className="text-theme-primary">'SQL'</span>],
                </div>
                <div className="pl-4">
                  <span className="text-theme-muted">openToWork:</span>{' '}
                  <span className="text-theme-accent font-semibold">true</span>
                </div>
                <div>{'};'}</div>
                <div className="pt-2 text-theme-muted flex items-center gap-2">
                  <span className="text-[#e89b6c] font-bold">&gt;</span>
                  <span>Ready to build reliable software solutions</span>
                </div>
              </motion.div>
            )}

            {activeTab === 'api' && (
              <motion.div
                key="api"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="space-y-1"
              >
                <div>
                  <span className="text-[#7eb2ff]">export async function</span>{' '}
                  <span className="text-[#e89b6c]">processRequest</span>(
                  <span className="text-amber-700 dark:text-amber-200">payload: DataPayload</span>) {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-[#7eb2ff]">const</span> validated ={' '}
                  <span className="text-[#e89b6c]">validateSchema</span>(payload);
                </div>
                <div className="pl-4">
                  <span className="text-[#7eb2ff]">const</span> result ={' '}
                  <span className="text-[#7eb2ff]">await</span>{' '}
                  <span className="text-theme-accent">Database</span>.
                  <span className="text-amber-700 dark:text-amber-200">insertRecord</span>(validated);
                </div>
                <div className="pl-4">
                  <span className="text-[#7eb2ff]">return</span> {'{ success: true, id: result.id };'}
                </div>
                <div>{'}'}</div>
              </motion.div>
            )}

            {activeTab === 'apex' && (
              <motion.div
                key="apex"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="space-y-1"
              >
                <div>
                  <span className="text-[#7eb2ff]">public with sharing class</span>{' '}
                  <span className="text-[#e89b6c]">DistributionService</span> {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-theme-muted">@AuraEnabled</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#7eb2ff]">public static</span>{' '}
                  <span className="text-theme-accent">List&lt;Record__c&gt;</span>{' '}
                  <span className="text-amber-700 dark:text-amber-200">getActiveAllocations</span>() {'{'}
                </div>
                <div className="pl-8">
                  <span className="text-[#7eb2ff]">return</span> [
                  <span className="text-emerald-600 dark:text-emerald-300">
                    SELECT Id, Status__c FROM Record__c
                  </span>
                  ];
                </div>
                <div className="pl-4">{'}'}</div>
                <div>{'}'}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3.5 pt-3 border-t border-theme flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 text-theme-secondary">
            <Server className="w-3.5 h-3.5 text-theme-accent" />
            <span className="font-mono">Node.js / Express</span>
          </div>
          <div className="flex items-center gap-2 text-theme-secondary">
            <Database className="w-3.5 h-3.5 text-[#e89b6c]" />
            <span className="font-mono">MongoDB &amp; SQL</span>
          </div>
        </div>
      </div>
    </div>
  );
};
