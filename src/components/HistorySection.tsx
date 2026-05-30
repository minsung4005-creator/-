/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Map, Clock, ArrowRight, Check, Sparkles, Filter, Landmark, Info } from "lucide-react";
import { KR_DOCUMENTS, JP_DOCUMENTS, EX_MAPS, ANYONGBOK_TIMELINE } from "../constants";
import { DocumentItem } from "../types";

interface HistorySectionProps {
  onComplete: () => void;
  isCompleted: boolean;
}

export default function HistorySection({ onComplete, isCompleted }: HistorySectionProps) {
  // 문서 필터링 탭
  const [docType, setDocType] = useState<"all" | "kr" | "jp">("all");
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);

  // 안용복 타임라인 현 단계 인덱스
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0);

  // 지도 분석 카드 선택 상태
  const [selectedMapId, setSelectedMapId] = useState<string>("paldo");

  const filteredDocs = [
    ...(docType === "all" || docType === "kr" ? KR_DOCUMENTS : []),
    ...(docType === "all" || docType === "jp" ? JP_DOCUMENTS : [])
  ];

  return (
    <div className="space-y-12 animate-fade-in">
      {/* 아카이브 인트로 헤더 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-150 text-blue-700 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">2차시: 사료와 지도로 규명하는 역사적 권원</h2>
            <p className="text-xs sm:text-sm text-slate-500">역사학적 사실의 가치는 '1차 사료(Primary Sources)의 과학적 대조 분석'에서 비롯됩니다.</p>
          </div>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed max-w-4xl">
          대한민국의 왕조 실록과 공식 행정 문헌뿐만 아니라, 아이러니하게도 <strong>일본 스스로 편찬하고 국가 권력이 발행한 관찬 문서와 고지도들</strong>이 독도가 결코 일본의 영토가 아니며 역사적으로 명백한 우리의 주권 영역 자산임을 가장 완벽하게 반증하고 있는 사실을 추적해 봅시다.
        </p>
      </div>

      {/* 1. 사료 디지털 보관소 (Digital Exhibits Library) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-blue-600" />
              한·일 고문서 디지털 사료 대조 디스플레이
            </h3>
            <p className="text-xs text-slate-500">핵심 단어가 하이라이트된 1차 고문서 원문을 누르면 현대어 번역과 영토 주권 수호 의의가 노출됩니다.</p>
          </div>

          {/* 소맥 필터 */}
          <div className="flex bg-slate-100 rounded-xl p-1 gap-1 self-start sm:self-center">
            <button
              onClick={() => setDocType("all")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                docType === "all" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              전체 사료 ({KR_DOCUMENTS.length + JP_DOCUMENTS.length})
            </button>
            <button
              onClick={() => setDocType("kr")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                docType === "kr" ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              조선·대한제국 사료 ({KR_DOCUMENTS.length})
            </button>
            <button
              onClick={() => setDocType("jp")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                docType === "jp" ? "bg-rose-650 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              일본 정부·관찬 사료 ({JP_DOCUMENTS.length})
            </button>
          </div>
        </div>

        {/* 대조 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc) => {
            const isKr = doc.sourceType === "KR";
            return (
              <div
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`group rounded-2xl border p-5 transition-all duration-300 flex flex-col justify-between hover:shadow-md cursor-pointer ${
                  selectedDoc?.id === doc.id
                    ? isKr
                      ? "bg-blue-50/50 border-blue-400 ring-2 ring-blue-400/20"
                      : "bg-rose-50/50 border-rose-400 ring-2 ring-rose-400/20"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-slate-400 font-bold font-mono">{doc.year} 편찬</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isKr ? "bg-blue-100 text-blue-700" : "bg-rose-100 text-rose-700"
                    }`}>
                      {isKr ? "조선 관찬 요람" : "일본 최고 주권"}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {doc.title}
                  </h4>

                  {/* 원문 하이라이팅 박스 */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-serif leading-relaxed text-sm text-slate-700 relative">
                    <span className="absolute -top-1.5 -left-1.5 text-[8px] bg-slate-300 text-slate-600 px-1 rounded uppercase tracking-wider scale-90 font-sans">원서 원문</span>
                    {doc.originalText}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold">{doc.author}</span>
                  <span className="text-blue-500 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    사료 분석 보기 <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 아코디언식 문서 상세 분석 패널 */}
        <AnimatePresence mode="wait">
          {selectedDoc && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className={`rounded-3xl p-6 sm:p-8 border shadow-lg ${
                selectedDoc.sourceType === "KR" 
                  ? "bg-slate-900 border-blue-900/60 text-white" 
                  : "bg-slate-900 border-rose-900/60 text-white"
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      selectedDoc.sourceType === "KR" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                    }`}>
                      {selectedDoc.sourceType === "KR" ? "대한민국 공식 영유" : "일본 사료의 고백"}
                    </span>
                    <span className="text-xs text-slate-400 font-mono font-bold">{selectedDoc.year} 저술 / {selectedDoc.author}</span>
                  </div>
                  <h4 className="text-lg sm:text-2xl font-black">{selectedDoc.title} 심층 분석 아카이브</h4>
                </div>
                <button
                  onClick={() => setSelectedDoc(null)}
                  className="p-1 px-2 text-xs bg-slate-800 text-slate-400 rounded-lg hover:text-white hover:bg-slate-700 cursor-pointer"
                >
                  닫기 ✕
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 font-serif leading-relaxed text-sm text-yellow-101 relative">
                    <div className="text-[10px] text-slate-500 font-sans tracking-tight mb-2 uppercase border-b border-slate-850 pb-1.5 font-bold">오리지널 1차 기록원문</div>
                    {selectedDoc.originalText}
                  </div>

                  <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800/60 leading-relaxed text-sm text-slate-300">
                    <div className="text-[10px] text-slate-500 tracking-tight mb-2 uppercase border-b border-slate-850 pb-1.5 font-bold">훈독 및 번역해석</div>
                    {selectedDoc.translation}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-start gap-2.5">
                      <div className="p-1 bg-amber-500/10 text-amber-400 rounded-lg shrink-0 mt-0.5 border border-amber-500/20">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">주요 핵심 키워드 맥락</h5>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {selectedDoc.highlights.map((h, i) => (
                            <span key={i} className="px-2.5 py-1 bg-slate-800 text-slate-200 rounded-lg text-xs font-semibold border border-slate-750">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 pt-4 border-t border-slate-850">
                      <div className="p-1 bg-blue-500/10 text-blue-400 rounded-lg shrink-0 mt-0.5 border border-blue-500/20">
                        <Info className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">동적 역사적 고정 의의</h5>
                        <p className="text-sm text-slate-350 leading-relaxed font-medium">
                          {selectedDoc.significance}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-blue-950/20 border border-blue-900/30 text-xs text-blue-300 leading-relaxed">
                    <strong>교육 포인트:</strong> {selectedDoc.sourceType === "KR" 
                      ? "우리나라는 고종 황제의 법치적 근대 행정 칙령 제41호를 무간 조율하여 1905년 일방적 시마네현 고시보다 국가 제도가 먼저 도래했음을 입증합니다." 
                      : "일본 최고 메이지 태정관 정부가 서한을 통해 독도가 조선 소속이며, 일본은 독도에 대한 하등 권리가 없음을 자백하도록 승인한 절대적인 수호 카드입니다."}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. 역사적 고지도 대조 분석 (Interactive Old Maps) */}
      <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80 space-y-6">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Map className="w-5 h-5 text-blue-600" />
            한·일 역사적 고지도(Old Map) 교차 분석 뷰어
          </h3>
          <p className="text-xs text-slate-500">당시 지리학자들이 설계한 국가 범위와 영토 구획 색채법을 탭으로 대조하며 확인하세요.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 지도 네비게이터 */}
          <div className="lg:col-span-4 space-y-4">
            {EX_MAPS.map((map) => {
              const isSelected = selectedMapId === map.id;
              return (
                <button
                  key={map.id}
                  onClick={() => setSelectedMapId(map.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-white border-blue-500 shadow-md ring-2 ring-blue-500/10"
                      : "bg-white/40 border-slate-200 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-400 font-mono">{map.year} 제작</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      map.origin === "조선" ? "bg-blue-100 text-blue-700" : "bg-rose-100 text-rose-700"
                    }`}>
                      {map.origin} 도록
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-800">{map.title}</h4>
                  <p className="text-xs text-slate-400 truncate mt-1">제작자: {map.author}</p>
                </button>
              );
            })}
          </div>

          {/* 지도 심층 인포그래픽 보드 */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            {EX_MAPS.filter(m => m.id === selectedMapId).map((map) => (
              <div key={map.id} className="space-y-4">
                <div className="flex border-b border-slate-100 pb-3 justify-between items-center">
                  <h4 className="text-base sm:text-lg font-black text-slate-850">
                    {map.title} 지도의 영토 주권 분석 결과
                  </h4>
                  <span className="text-xs text-slate-400 font-semibold font-mono">
                    작가: {map.author} / {map.year}
                  </span>
                </div>

                {/* 가상 지도 인포그래픽 일러스트레이터 */}
                <div className="bg-slate-900 aspect-video rounded-xl p-5 border border-slate-800 text-white flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  
                  {/* 지도 형상화 그래픽 */}
                  <div className="relative z-10 flex-1 flex items-center justify-around">
                    {map.id === "paldo" && (
                      <div className="text-center space-y-4 w-full">
                        <div className="flex justify-center gap-10 items-end">
                          <div className="w-16 h-28 bg-blue-900/30 border-2 border-blue-700/60 rounded-t-full flex items-center justify-center font-bold text-xs text-blue-300">
                            한반도 본토
                          </div>
                          <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center text-[10px] text-slate-400">
                              울릉
                            </div>
                            <div className="w-6 h-6 rounded-full bg-blue-600 border border-blue-400 animate-pulse flex items-center justify-center text-[9px] text-white font-bold">
                              우산
                            </div>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-400">고대로부터 독도를 국가 인지 울타리 내에 명시한 조선 최초의 관찬 팔도지</p>
                      </div>
                    )}

                    {map.id === "keijo" && (
                      <div className="text-center space-y-4 w-full">
                        <div className="flex justify-center gap-12 items-center">
                          <div className="w-20 h-16 bg-rose-600/20 border-2 border-rose-500 text-rose-300 text-xs rounded font-bold flex items-center justify-center">
                            일본 열도 [색칠함]
                          </div>
                          <div className="w-1 bg-slate-700 h-12"></div> {/* 경위도 선 */}
                          <div className="flex flex-col gap-2">
                            <div className="w-8 h-8 bg-slate-800/80 border border-slate-700 rounded-full flex items-center justify-center text-[9px] text-slate-500 font-mono">
                              鬱陵
                            </div>
                            <div className="w-8 h-8 bg-slate-800/80 border border-slate-700 rounded-full flex items-center justify-center text-[9px] text-slate-500 font-mono text-blue-400">
                              獨島
                            </div>
                            <span className="text-[9px] text-slate-500 font-bold">[무채색으로 비워둠]</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-400">자국의 영역은 색칠하고 독도·울릉도는 백색 무채색 처리해 영역 밖 영외로 공인함</p>
                      </div>
                    )}

                    {map.id === "sangoku" && (
                      <div className="text-center space-y-4 w-full">
                        <div className="flex justify-center gap-14 items-center">
                          <div className="space-y-1">
                            <div className="w-16 h-28 bg-yellow-500/20 border-2 border-yellow-500 text-yellow-300 text-xs rounded-lg font-bold flex items-center justify-center">
                              조선 반도
                            </div>
                            <span className="text-[10px] text-yellow-500 font-bold">[황색 채색]</span>
                          </div>
                          <div className="flex flex-col items-center gap-2">
                            <div className="flex gap-2">
                              <div className="w-6 h-6 bg-yellow-500 border border-yellow-400 rounded-full flex items-center justify-center text-[8px] text-yellow-950 font-bold">
                                울릉
                              </div>
                              <div className="w-6 h-6 bg-yellow-500 border border-yellow-400 rounded-full animate-bounce flex items-center justify-center text-[8px] text-yellow-950 font-bold">
                                독도
                              </div>
                            </div>
                            <span className="text-[9px] bg-yellow-950 text-yellow-300 py-0.5 px-1.5 rounded-lg border border-yellow-600 font-serif font-bold">
                              朝鮮ノ持 (조선의 소유)
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="w-16 h-20 bg-rose-900/10 border border-rose-800 text-rose-500 text-xs rounded font-medium flex items-center justify-center">
                              일본 국토
                            </div>
                            <span className="text-[10px] text-rose-500">[녹/분홍 채색]</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-405">조선과 독도를 통일된 황색으로 채색하고, 명백히 조선령임을 글자로 새긴 최강의 지도</p>
                      </div>
                    )}
                  </div>

                  {/* 인포그래픽 캡션 */}
                  <div className="bg-slate-950/80 p-2 text-center rounded text-[11px] text-slate-450 border border-slate-850">
                    * 위 다이어그램은 인포그래픽 개념을 활용해 고지도의 역사적 핵심 특징을 시뮬레이션 묘사한 것입니다.
                  </div>
                </div>

                {/* 특징 조약 리스트 */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">지도 제작 특징 목록</span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 leading-relaxed font-semibold">
                    {map.features.map((feature, idx) => (
                      <li key={idx} className="flex gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 지리학적 의의 결론 */}
                <div className="bg-blue-50/60 p-4 border border-blue-100 rounded-2xl text-xs sm:text-sm text-slate-750 font-medium">
                  <strong>지도의 주권 증명 의의:</strong> {map.significance}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. 안용복 사건과 외교 교섭 (Interactive Timeline) */}
      <div className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            안용복 사건과 한·일 첫 번째 외교 교섭 타임라인
          </h3>
          <p className="text-xs text-slate-500">17세기 후반 평범한 조선의 어부 안용복 선생이 일본 에도 막부 측의 영토 확인서 및 침범 불인가 정취를 얻어낸 연혁을 단계별로 밟아보세요.</p>
        </div>

        {/* 인터랙티브 타임라인 트래커 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-8 shadow-sm">
          <div className="flex justify-between items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
            {ANYONGBOK_TIMELINE.map((step, idx) => {
              const isActive = activeTimelineStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveTimelineStep(idx)}
                  className={`flex-1 flex flex-col items-center text-center px-4 py-2.5 rounded-xl border transition-all duration-300 min-w-[130px] cursor-pointer ${
                    isActive
                      ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100"
                      : "bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100"
                  }`}
                >
                  <span className={`text-[10px] font-bold font-mono uppercase mb-0.5 ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>STEP 0{step.id}</span>
                  <span className="text-xs font-extrabold leading-none">{step.year}</span>
                  <span className="text-[11px] truncate w-full mt-1.5 opacity-80">{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* 한층 극적인 단계 상세 내용 애니메이션 */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTimelineStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-blue-600 tracking-wider bg-blue-100 px-2 py-0.5 rounded-md">
                    {ANYONGBOK_TIMELINE[activeTimelineStep].year} 연혁
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">| 안용복 외교 전술</span>
                </div>

                <h4 className="text-base sm:text-xl font-bold text-slate-800 leading-tight">
                  {ANYONGBOK_TIMELINE[activeTimelineStep].title}
                </h4>

                <p className="text-sm font-semibold text-slate-600 leading-relaxed">
                  {ANYONGBOK_TIMELINE[activeTimelineStep].description}
                </p>

                <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-500 leading-relaxed space-y-1">
                  <strong className="text-slate-850 block">실제 역사 일화 및 경과 기록:</strong>
                  {ANYONGBOK_TIMELINE[activeTimelineStep].detail}
                </div>
              </div>

              <div className="lg:col-span-4 bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-xl border border-indigo-800 text-center space-y-3 shadow-inner">
                <span className="text-[10px] font-bold text-blue-300 block uppercase tracking-widest">역사적 수호 교훈</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeTimelineStep === 0 && "평민임에도 한문 지식과 국제법적 논리로 무장해 압제 세력의 영토 섭리에 맞서 강력한 국권 주장을 편쳤습니다."}
                  {activeTimelineStep === 1 && "일본의 변주가 '울릉도와 독도는 우리 땅이 아니다'라며 공식 인가를 냄으로써 정부 귀속 영외 경계가 확정되었습니다."}
                  {activeTimelineStep === 2 && "공식 외교 쟁송을 예방하기 위해 일본 어민의 도해 자체를 완전 금지해 영해 침범 분쟁의 법치를 매조지었습니다."}
                  {activeTimelineStep === 3 && "스스로 관리 자격을 가칭하여 조선의 전대미문 국가 관리 체계를 세워 사적 어민 불법 조업을 영구 격퇴시켰습니다."}
                </p>
                <div className="pt-2 border-t border-slate-800 flex justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 학습 완료 체크 바 */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 pt-8 gap-4">
        <div className="text-slate-500 text-xs sm:text-sm">
          {isCompleted ? (
            <span className="text-emerald-600 font-bold flex items-center gap-1.5">
              <Check className="w-4 h-4" /> 2차시 역사적 문서 및 지도 대조 분석 학습을 아주 우수하게 통과했습니다!
            </span>
          ) : (
            <span>모든 고문서 카드와 지도 아카이브 리스트를 짚어보셨다면 마스터 도장을 인증받으세요!</span>
          )}
        </div>
        <button
          onClick={onComplete}
          className={`px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-md cursor-pointer ${
            isCompleted
              ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100"
              : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100"
          }`}
        >
          {isCompleted ? "학습 완료됨 (다시 확인)" : "2차시 학습 완료 인증하기"}
        </button>
      </div>

    </div>
  );
}
