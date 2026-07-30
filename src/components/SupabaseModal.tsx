import React, { useState } from 'react';
import { X, Database, CheckCircle2, Copy, AlertCircle, Code, ShieldCheck } from 'lucide-react';
import { SupabaseConfig } from '../types';
import { generateSupabaseSQLSchema, initSupabase } from '../lib/supabase';

interface SupabaseModalProps {
  isOpen: boolean;
  config: SupabaseConfig;
  onClose: () => void;
  onConfigSaved: (config: SupabaseConfig) => void;
}

export const SupabaseModal: React.FC<SupabaseModalProps> = ({
  isOpen,
  config,
  onClose,
  onConfigSaved,
}) => {
  const [activeTab, setActiveTab] = useState<'config' | 'sql'>('config');
  const [url, setUrl] = useState(config.url);
  const [anonKey, setAnonKey] = useState(config.anonKey);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  if (!isOpen) return null;

  const sqlSchema = generateSupabaseSQLSchema();

  const handleSaveConnection = () => {
    if (!url || !anonKey) {
      setIsError(true);
      setStatusMessage('Supabase URL과 Anon Key를 모두 입력해주세요.');
      return;
    }

    try {
      const client = initSupabase(url, anonKey);
      if (client) {
        setIsError(false);
        setStatusMessage('Supabase 데이터베이스 연동 정보가 저장되었습니다!');
        onConfigSaved({ url, anonKey, isConnected: true });
      } else {
        setIsError(true);
        setStatusMessage('Supabase 클라이언트 생성에 실패했습니다. URL을 확인해주세요.');
      }
    } catch (e: any) {
      setIsError(true);
      setStatusMessage(`연동 실패: ${e.message || '정보를 다시 확인해주세요.'}`);
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          id="supabase-modal-close-btn"
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Supabase 데이터베이스 연동 및 SQL 가이드
            </h2>
            <p className="text-xs text-slate-500">
              내 Supabase 대시보드에 딜레마 데이터 및 응답 수집 테이블을 생성하세요.
            </p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 mb-6 gap-4">
          <button
            onClick={() => setActiveTab('config')}
            id="supabase-tab-config-btn"
            className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'config'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>1. Supabase 접속 정보 입력</span>
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            id="supabase-tab-sql-btn"
            className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'sql'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>2. 테이블 생성 SQL 스크립트</span>
          </button>
        </div>

        {/* Tab 1: Config Input */}
        {activeTab === 'config' && (
          <div className="space-y-4 overflow-y-auto pr-1">
            <div className="bg-purple-50 border border-purple-100 p-4 rounded-2xl text-xs text-purple-900 leading-relaxed">
              💡 <strong>Supabase 연동 안내:</strong> Supabase 대시보드의 Project Settings → API에서 <code>URL</code>과 <code>anon (public) key</code>를 복사해 입력하세요. 설정 시 앱의 딜레마 내용 및 투표 데이터가 내 Supabase와 자동 연동됩니다.
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Project URL (https://xxxx.supabase.co)
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://your-project.supabase.co"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                API Anon Key (eyJhbGci...)
              </label>
              <input
                type="text"
                value={anonKey}
                onChange={(e) => setAnonKey(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
              />
            </div>

            {statusMessage && (
              <div
                className={`p-3.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  isError ? 'bg-rose-50 text-rose-800 border border-rose-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {isError ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{statusMessage}</span>
              </div>
            )}

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={handleSaveConnection}
                id="supabase-save-btn"
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                연동 정보 저장 및 연결 테스트
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: SQL Script */}
        {activeTab === 'sql' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-600">
                Supabase 대시보드의 <strong>SQL Editor</strong>에 아래 쿼리를 붙여넣고 <strong>Run</strong>을 누르면 <code>dilemmas</code> 및 <code>responses</code> 테이블과 초기 데이터가 자동 생성됩니다.
              </p>
              <button
                onClick={handleCopySql}
                id="supabase-copy-sql-btn"
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 transition-colors shrink-0"
              >
                {copiedSql ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSql ? '복사됨!' : 'SQL 복사'}</span>
              </button>
            </div>

            <div className="flex-1 bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-xs overflow-y-auto max-h-80 border border-slate-800 leading-relaxed select-all">
              <pre>{sqlSchema}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
