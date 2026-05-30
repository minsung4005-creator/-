/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, GraduationCap, MapPin, CheckCircle, Award } from "lucide-react";
import { LessonStatus } from "../types";

interface HeaderProps {
  status: LessonStatus;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function LessonHeader({ status, activeTab, setActiveTab }: HeaderProps) {
  // 진도율 계산
  const completedCount = Object.values(status).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 4) * 100);

  const navItems = [
    { id: "lesson1", label: "1차시: 지리적 특성 & 영역" },
    { id: "lesson2", label: "2차시: 사료와 고지도 규명" },
    { id: "lesson3", label: "3차시: 현대 갈등 & 평화 수호" },
    { id: "lesson4", label: "활동지: 평화 교과서 집필" },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800">
      {/* 최상단 메인 띠 */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-400/20 text-blue-400 rounded-full text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              독도 역사·지리 융합 수업 보조 교재
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
              독도 영토 주권 교육 <span className="text-blue-400">종합 플랫폼</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              중·고교생을 위한 사실 기반 역사·지리 융합 디지털 교재입니다. 감정적 해법을 넘어 명확한 사료 교차 검증과 지리 분석을 통해 동아시아의 평화 공동 번영과 주권 의식을 확립합니다.
            </p>
          </div>

          {/* 진도율 도넛/진도 미터 */}
          <div className="bg-slate-800/60 rounded-2xl p-5 border border-slate-700/50 min-w-[260px] flex items-center justify-between shadow-lg backdrop-blur-sm">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium block">나의 학습 진척도</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-blue-400 leading-none">{progressPercent}%</span>
                <span className="text-xs text-slate-500">완료</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>총 4개 중 {completedCount}개 마스터</span>
              </div>
            </div>

            {/* 도넛형 차트 대체 슬림바 디자인 */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-700"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-400 transition-all duration-500 ease-out"
                  strokeDasharray={`${progressPercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute text-center mt-0.5">
                <Award className={`w-6 h-6 ${completedCount === 4 ? 'text-amber-400 animate-bounce' : 'text-slate-400'}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 탭 네비게이션 네비게이터 */}
      <div className="bg-slate-950 px-4 py-1 border-t border-slate-800">
        <nav className="max-w-7xl mx-auto flex overflow-x-auto gap-1 py-2 no-scrollbar" aria-label="Tabs">
          {navItems.map((item) => {
            const isCompleted = status[item.id as keyof LessonStatus];
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-btn-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-900/30 font-bold"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                }`}
              >
                <span>{item.label}</span>
                {isCompleted && (
                  <CheckCircle className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
