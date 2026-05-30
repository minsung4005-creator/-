/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import LessonHeader from "./components/LessonHeader";
import GeographySection from "./components/GeographySection";
import HistorySection from "./components/HistorySection";
import ModernSection from "./components/ModernSection";
import ActivityWorksheet from "./components/ActivityWorksheet";
import { LessonStatus } from "./types";
import { GraduationCap, BookOpen, Compass, AlertTriangle, ShieldCheck, Heart } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("lesson1");

  // 각 단원의 학습 상태를 로컬 스토리지로부터 로드 및 추적
  const [status, setStatus] = useState<LessonStatus>(() => {
    const saved = localStorage.getItem("dokdo_platform_lesson_status_v2");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved status", e);
      }
    }
    return {
      lesson1: false,
      lesson2: false,
      lesson3: false,
      lesson4: false,
    };
  });

  useEffect(() => {
    localStorage.setItem("dokdo_platform_lesson_status_v2", JSON.stringify(status));
  }, [status]);

  // 학습 완료 변경 처리 함수
  const handleCompleteLesson = (lessonId: keyof LessonStatus) => {
    setStatus((prev) => ({
      ...prev,
      [lessonId]: true,
    }));

    // 자동 다음 탭 흐름 유도 가이드
    let nextTab = "";
    if (lessonId === "lesson1") nextTab = "lesson2";
    else if (lessonId === "lesson2") nextTab = "lesson3";
    else if (lessonId === "lesson3") nextTab = "lesson4";

    if (nextTab) {
      setTimeout(() => {
        setActiveTab(nextTab);
        // 부드럽게 최상단 스크롤
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans transition-all selection:bg-blue-500/20 selection:text-blue-900">
      {/* 1. 학습 대시보드 및 네비게이션 헤더 */}
      <LessonHeader
        status={status}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* 2. 메인 아카데믹 컨텐츠 패널 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative">
          {/* 각 탭 별 지성 프레젠테이션 수렴 */}
          {activeTab === "lesson1" && (
            <GeographySection
              isCompleted={status.lesson1}
              onComplete={() => handleCompleteLesson("lesson1")}
            />
          )}

          {activeTab === "lesson2" && (
            <HistorySection
              isCompleted={status.lesson2}
              onComplete={() => handleCompleteLesson("lesson2")}
            />
          )}

          {activeTab === "lesson3" && (
            <ModernSection
              isCompleted={status.lesson3}
              onComplete={() => handleCompleteLesson("lesson3")}
            />
          )}

          {activeTab === "lesson4" && (
            <ActivityWorksheet
              isCompleted={status.lesson4}
              onComplete={() => handleCompleteLesson("lesson4")}
            />
          )}
        </div>
      </main>

      {/* 3. 푸터 고유 서술 (학술 서명 의의) */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 mt-16 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex justify-center items-center gap-1.5 text-xs text-slate-400 font-semibold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-blue-400" />
            <span>대한민국 역사·지리 평화교육위원회 편찬</span>
          </div>
          
          <p className="text-xs text-slate-505 max-w-xl mx-auto leading-relaxed">
            본 교재 플랫폼은 평화 지향적 독도 주권 교육 활성화를 목적으로 중·고등학교 수업의 우수한 보조 및 자율 학습 도구로 기획되었습니다. 일체 무단 전재를 금하며 오직 교육적 번영을 기원합니다.
          </p>

          <div className="text-[10px] text-slate-500 font-mono pt-2">
            © 2026 Dokdo Sovereignty Education Joint Platform. Built with National Geography Values.
          </div>
        </div>
      </footer>
    </div>
  );
}

