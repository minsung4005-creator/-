/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, UserCheck, Flame, HeartHandshake, Eye, Download, Save, CheckCircle, RefreshCw, AlertCircle } from "lucide-react";
import { WorksheetData, DiscussionData } from "../types";

interface ActivityWorksheetProps {
  onComplete: () => void;
  isCompleted: boolean;
}

const STORAGE_WORKSHEET_KEY = "dokdo_platform_worksheet_new";
const STORAGE_DISCUSSION_KEY = "dokdo_platform_discussion_new";

const PRESET_TEMPLATE = `동해의 영원히 평화로운 섬 독도는 역사의 1차 사료를 통해 그 확고한 주권이 증명됩니다. 대한민국의 『세종실록지리지(1454년)』에는 '울릉도와 독도가 서로 거리가 멀지 않아 맑은 날 육안으로 뚜렷이 관측 가능하다'고 기록되어 생활권의 일부였음을 명확히 보여줍니다. 또한 일본 메이지 정부 최고 기관이 내린 『태정관 지령(1877년)』에서도 '울릉도 외 일도(독도)는 일본과 관계없는 조선의 영토임'을 스스로 분명히 명시하며 자국의 영토 밖으로 배제하였습니다. 오늘날 비록 배타적 경제수역(EEZ) 설정 과정에서 어업 갈등과 아픔을 겪기도 하였으나, 우리 미래 세대들은 감정적 대립론을 지양하고 이러한 역사적 진실과 팩트를 직시하며 동해를 함께 가꾸어가는 평화와 호혜의 바다로 협력 지적 상생을 일구어내야 합니다.`;

export default function ActivityWorksheet({ onComplete, isCompleted }: ActivityWorksheetProps) {
  // 폼 필드 상태
  const [worksheet, setWorksheet] = useState<WorksheetData>({
    studentNameKo: "",
    studentNameJa: "",
    lessonTitle: "동해의 영원하고 평화로운 섬, 독도의 실효 역사 대조",
    coorAuthorText: "",
    feedback: {
      hasSaju: false,
      hasTeijokan: false,
      isObjective: true,
      lengthOk: false,
      issues: []
    },
    evaluatorOpinion: "집필 원고의 사실성 검증 결과, 역사적 핵심 1차 사료들의 논거가 매우 과학적이고 명료하게 정립되어 기술되었습니다. 일방적 자국 편향의 비난을 차단하고 동아시아 상생 협력을 제고한 평화 교과서 집필로 인증합니다."
  });

  const [discussions, setDiscussions] = useState<DiscussionData>({
    q1: "",
    q2: "",
    q3: ""
  });

  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // 로컬 스토리지로부터 복원해 오기
  useEffect(() => {
    const savedWorksheet = localStorage.getItem(STORAGE_WORKSHEET_KEY);
    const savedDiscussion = localStorage.getItem(STORAGE_DISCUSSION_KEY);

    if (savedWorksheet) {
      try {
        setWorksheet(JSON.parse(savedWorksheet));
      } catch (e) {
        console.error("Failed to load saved worksheet", e);
      }
    }
    if (savedDiscussion) {
      try {
        setDiscussions(JSON.parse(savedDiscussion));
      } catch (e) {
        console.error("Failed to load saved discussions", e);
      }
    }
  }, []);

  // 공동 집필 텍스트 변경 시 실시간 주해 분석 피드백 감지
  const handleWriterTextChange = (text: string) => {
    const wordCount = text.length;

    // 조건 1: 세종실록지리지 포함 여부 (또는 신증동국여지승람, 칙령 등 언급)
    const hasSaju = text.includes("세종실록") || text.includes("지리지") || text.includes("칙령") || text.includes("고문서");
    // 조건 2: 태정관 지령 포함 여부 (또는 은주시청합기 등 언급)
    const hasTeijokan = text.includes("태정관") || text.includes("지령") || text.includes("은주시청합기");
    // 조건 3: 감정적 표현 배제 여부
    const emotionalWords = ["원숭이", "미친", "일본놈", "침략자새끼", "쓰레기", "다 죽여", "욕설"];
    const containsEmotional = emotionalWords.some((word) => text.includes(word));
    const isObjective = !containsEmotional && text.trim().length > 0;
    // 조건 4: 분량 준수 (10줄 이내, 글자수 대략 100자에서 600자 사이)
    const lengthOk = wordCount >= 100 && wordCount <= 750;

    const issues: string[] = [];
    if (!hasSaju) issues.push("조선 고문서 사료(세종실록지리지 등)의 사구 논거를 보강하면 좋겠습니다.");
    if (!hasTeijokan) issues.push("일본 정부 공식 사료(태정관 지령 등)를 인용해 객관성을 높여보세요.");
    if (containsEmotional) issues.push("비방성 감정 단어를 거르고 중립적인 학술 용어와 팩트로 가다듬어 보세요.");
    if (wordCount < 100) issues.push("공동 서술의 구체성을 보강해 주세요 (최소 100자 이상).");
    if (wordCount > 750) issues.push("분량이 너무 방대합니다 (최대 750자 이내로 정돈).");

    setWorksheet((prev) => ({
      ...prev,
      coorAuthorText: text,
      feedback: {
        hasSaju,
        hasTeijokan,
        isObjective,
        lengthOk,
        issues
      }
    }));
    setIsSaved(false);
  };

  const loadTemplate = () => {
    handleWriterTextChange(PRESET_TEMPLATE);
  };

  // 폼 정보 임시 영구 로컬 저장
  const handleSaveToLocalStorage = () => {
    localStorage.setItem(STORAGE_WORKSHEET_KEY, JSON.stringify(worksheet));
    localStorage.setItem(STORAGE_DISCUSSION_KEY, JSON.stringify(discussions));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  // 최종 교과서 원고 제출 & 수여
  const handleSubmitWorksheet = (e: React.FormEvent) => {
    e.preventDefault();
    if (worksheet.feedback.issues.length > 0 && !worksheet.coorAuthorText.includes("세종실록")) {
      alert("집필 조건(한·일 사료 최소 2개 이상 제시, 객관성 준수 등)을 다시 확인해 가다듬은 후 완료 제출해 주세요.");
      return;
    }
    
    handleSaveToLocalStorage();
    setSubmitted(true);
    onComplete(); // 4단원 학습 완료 액션 전달
  };

  const handleResetForm = () => {
    if (window.confirm("작성 중인 교과서 공동 집필 원고와 학습 성찰 답변을 모두 초기화하시겠습니까?")) {
      localStorage.removeItem(STORAGE_WORKSHEET_KEY);
      localStorage.removeItem(STORAGE_DISCUSSION_KEY);
      setWorksheet({
        studentNameKo: "",
        studentNameJa: "",
        lessonTitle: "동해의 영원하고 평화로운 섬, 독도의 실효 역사 대조",
        coorAuthorText: "",
        feedback: { hasSaju: false, hasTeijokan: false, isObjective: true, lengthOk: false, issues: [] },
        evaluatorOpinion: "집필 원고의 사실성 검증 결과, 역사적 핵심 1차 사료들의 논거가 매우 과학적이고 명료하게 정립되어 기술되었습니다. 일방적 자국 편향의 비난을 차단하고 동아시아 상생 협력을 제고한 평화 교과서 집필로 인증합니다."
      });
      setDiscussions({ q1: "", q2: "", q3: "" });
      setSubmitted(false);
    }
  };

  // 브라우저 프린트 함수 편법
  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      {/* 학습 목적 안내 배너 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <span className="p-2.5 bg-blue-150 text-blue-700 rounded-xl">
            <HeartHandshake className="w-6 h-6 text-indigo-600" />
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">[수업 활동지] 한·일 평화 공동 교과서 집필하기</h2>
            <p className="text-xs sm:text-sm text-slate-500">한일 미래 세대가 공유할 수 있는 객관적인 독도 공동 역사 장 단원을 직접 집필해 봅니다.</p>
          </div>
        </div>
        
        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-850 text-white text-xs sm:text-sm space-y-3">
          <strong className="text-blue-400 block font-bold">🎯 공동 교과서 집필 미션 요건 및 가이드</strong>
          <ul className="space-y-1.5 text-slate-350 list-disc list-inside">
            <li><strong>사료 근거성:</strong> 2차시에서 탐구한 한·일 고문서 사료(예: 태정관 지령, 세종실록지리지 등) 중 <strong>최소 2개 이상</strong>의 1차 사료를 역사적 물증으로 서술 내에 제시해야 합니다.</li>
            <li><strong>비방성 배제:</strong> 일방적인 감정적 비난이나 적대감을 걸러내고 사실(Fact)에 중심을 둔 평화 공동체 지향 관점을 지키세요.</li>
            <li><strong>분량 원칙:</strong> 모둠 활동 성격으로 약 250자 전후의 정밀한 글자수로 요소를 조율해 완성해 보세요.</li>
          </ul>
        </div>
      </div>

      {/* 실시간 집필 에디터 폼 */}
      <form onSubmit={handleSubmitWorksheet} className="space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
            <UserCheck className="w-5 h-5 text-blue-600" />
            한·일 연합 공동 교과서 - 독도 단원 서술 제안서 서식
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">모둠 대표 (한국 학생 성명)</label>
              <input
                type="text"
                required
                placeholder="예: 김민수 (한국 역사고 소속)"
                value={worksheet.studentNameKo}
                onChange={(e) => setWorksheet({ ...worksheet, studentNameKo: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">가상 공동 집필자 (일본 학생 성명)</label>
              <input
                type="text"
                required
                placeholder="예: 사토 유토 (동경 평화고 소속)"
                value={worksheet.studentNameJa}
                onChange={(e) => setWorksheet({ ...worksheet, studentNameJa: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase">우리가 함께 제안하는 공동 독도 단원 제목</label>
            <input
              type="text"
              required
              placeholder="예: 고문서와 고지도가 공인하는 동해의 평화로운 섬, 독도 영유사"
              value={worksheet.lessonTitle}
              onChange={(e) => setWorksheet({ ...worksheet, lessonTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm font-bold"
            />
          </div>

          {/* 에디터 필드 */}
          <div className="space-y-3 relative">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase">공동 집필 본문 원고 서술란</label>
              <button
                type="button"
                onClick={loadTemplate}
                className="text-xs text-blue-650 hover:text-blue-800 flex items-center gap-1 font-bold underline cursor-pointer"
              >
                교과서 작성 예시 템플릿 불러오기
              </button>
            </div>

            <textarea
              required
              rows={8}
              placeholder="위 집필 미션 요건을 준수하여, 한일 학생들이 합의하고 동의할 수 있는 객관적인 사실 기반의 독도 영지 서술 원고를 직접 타이핑 하세요..."
              value={worksheet.coorAuthorText}
              onChange={(e) => handleWriterTextChange(e.target.value)}
              className="w-full px-4 py-4 rounded-2xl border border-slate-300 text-slate-800 font-sans leading-relaxed text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 placeholder:italic font-semibold"
            />

            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
              <span>* 실시간 분석 엔진이 인용 사료와 학술 객관성을 진단하고 있습니다.</span>
              <span className="font-bold text-slate-700">공동 원고 글자 수: {worksheet.coorAuthorText.length} 자</span>
            </div>
          </div>

          {/* 실시간 보장 피드백 엔진 */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
            <span className="text-xs font-bold text-slate-400 block uppercase tracking-wider">실시간 집필 조건 충족 체크 진단</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
                <span className={`w-2.5 h-2.5 rounded-full ${worksheet.feedback.hasSaju ? 'bg-emerald-500 animate-ping' : 'bg-rose-450'}`}></span>
                <span className="text-xs font-bold text-slate-700">조선 고문서 사료</span>
              </div>

              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
                <span className={`w-2.5 h-2.5 rounded-full ${worksheet.feedback.hasTeijokan ? 'bg-emerald-500 animate-ping' : 'bg-rose-450'}`}></span>
                <span className="text-xs font-bold text-slate-700">일본 최고지령</span>
              </div>

              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
                <span className={`w-2.5 h-2.5 rounded-full ${worksheet.feedback.isObjective ? 'bg-emerald-500 animate-ping' : 'bg-rose-450'}`}></span>
                <span className="text-xs font-bold text-slate-700">학술적 객관 필체</span>
              </div>

              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
                <span className={`w-2.5 h-2.5 rounded-full ${worksheet.feedback.lengthOk ? 'bg-emerald-500 animate-ping' : 'bg-rose-450'}`}></span>
                <span className="text-xs font-bold text-slate-700">분량 조건 준수</span>
              </div>
            </div>

            {worksheet.feedback.issues.length > 0 ? (
              <div className="bg-amber-50 rounded-xl p-3.5 border border-amber-200 text-xs text-amber-800 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>더 높은 완결성을 위해 아래 내용을 보강해 보세요:</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-amber-900 ml-1">
                  {worksheet.feedback.issues.map((issue, idx) => (
                    <li key={idx} className="font-semibold">{issue}</li>
                  ))}
                </ul>
              </div>
            ) : worksheet.coorAuthorText.length > 0 ? (
              <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-250 text-xs text-emerald-800 font-bold flex items-center gap-2">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-600 animate-pulse" />
                <span>축하합니다! 공동 교과서 집필 조건을 모두 완벽하게 엄수했습니다. 즉시 심사 의견 제출이 가능합니다!</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* 2차: 토론 및 성찰 질문 리스트 워크북 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              배움 마무리 토론 및 성찰 질문 워크북
            </h3>
            <p className="text-xs text-slate-500">배운 핵심 역사 사실에 대한 본인의 복합적 신념과 논리를 완결성 있게 채워보세요.</p>
          </div>

          {/* 질문 1 */}
          <div className="space-y-2 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-normal">
              Q1. 일본의 1877년 『태정관 지령』과 첨부된 『기죽도약도』가 일본 현대 내무성 및 정부의 &ldquo;에도시대부터 독도를 자국 고유 영토로 인식했다&rdquo;는 왜곡 주장을 완벽히 격파하고 전복하는 가장 강력한 영토 수호 조문 자산인 구체적 이유는 무엇입니까?
            </h4>
            <textarea
              rows={3}
              placeholder="본인이 배운 사료 지식을 활용해 서술형으로 소신을 서술해 보세요..."
              value={discussions.q1}
              onChange={(e) => {
                setDiscussions({ ...discussions, q1: e.target.value });
                setIsSaved(false);
              }}
              className="w-full bg-white px-3.5 py-3 rounded-lg border border-slate-300 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500/20 font-semibold"
            />
          </div>

          {/* 질문 2 */}
          <div className="space-y-2 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-normal">
              Q2. 1998년 전격 체결된 『신한일어업협정』에서 독도가 우리의 독자적인 배타적 경제수역(EEZ)의 완전한 기점이 되지 못하고 양국 공동의 &apos;중간수역&apos; 내에 편입되게 된 다각적 합의 배경과 어업 수산 자원 보호 영유권 관제 측면을 성찰 평가해 봅시다.
            </h4>
            <textarea
              rows={3}
              placeholder="유엔해양법협협(UNCLOS) 도입과 배타적경제수역 겹침 구조를 짚어 성술해 보세요..."
              value={discussions.q2}
              onChange={(e) => {
                setDiscussions({ ...discussions, q2: e.target.value });
                setIsSaved(false);
              }}
              className="w-full bg-white px-3.5 py-3 rounded-lg border border-slate-300 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500/20 font-semibold"
            />
          </div>

          {/* 질문 3 */}
          <div className="space-y-2 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-normal">
              Q3. 독도 갈등을 양국 미래 세대의 우방 관계 속에서 영외 평화적으로 조율하고 상생 해결하기 위해, 한일 청소년 역사 문화 소통 캠프나 한일 학술 공동 번영 연구 교류 활성화가 왜 우리의 주권 수호 원칙에 합당한지 본인의 지적 논리를 세워 봅시다.
            </h4>
            <textarea
              rows={3}
              placeholder="분쟁론에 휘말리지 않으면서도 명확한 팩트를 기반으로 일본 지성들과 지적으로 연대하는 가치를 소신 있게 풀어 적어보세요..."
              value={discussions.q3}
              onChange={(e) => {
                setDiscussions({ ...discussions, q3: e.target.value });
                setIsSaved(false);
              }}
              className="w-full bg-white px-3.5 py-3 rounded-lg border border-slate-300 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500/20 font-semibold"
            />
          </div>
        </div>

        {/* 폼 액션 도구 패널 */}
        <div className="flex justify-between items-center bg-slate-900 p-5 rounded-2xl text-white">
          <button
            type="button"
            onClick={handleResetForm}
            className="px-4 py-2 border border-slate-700 hover:bg-slate-800 text-slate-350 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> 원고 전체 초기화
          </button>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSaveToLocalStorage}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {isSaved ? "로컬 저장 완료!" : "임시 파일 임시 저장"}
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow shadow-blue-900/30 cursor-pointer"
            >
              공동 교과서 심사 제출하기
            </button>
          </div>
        </div>
      </form>

      {/* 제출 완료 시 등장하는 학술 수료증 리포트 프레젠터 (프린트 지원 가능) */}
      {submitted && (
        <div className="bg-amber-50 border-4 border-double border-amber-300 rounded-3xl p-6 sm:p-10 text-center space-y-6 shadow-xl max-w-3xl mx-auto printable-area relative">
          <div className="absolute top-4 right-4 text-[9px] text-amber-800 opacity-60 font-mono">* 웹 인쇄 시 이 발급 위원 증서가 보존되어 출력됩니다.</div>
          
          <div className="space-y-2">
            <span className="text-xs font-serif font-black text-amber-800 uppercase tracking-widest block">CERTIFICATE OF HISTORICAL DIPLOMACY</span>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-slate-900">한·일 역사 평화교과서 수료 및 주권 위원 위촉장</h3>
          </div>

          <div className="w-1 bg-amber-200 h-8 mx-auto"></div>

          <div className="space-y-4 max-w-xl mx-auto text-left text-slate-800 text-xs sm:text-sm leading-relaxed border-t border-b border-amber-200 py-6 font-medium">
            <p>
              <strong>제안 교과서 제목:</strong> <span className="text-slate-900 font-bold underline">{worksheet.lessonTitle}</span>
            </p>
            <p className="mt-1">
              <strong>위촉 위원 명단:</strong> 
              <span className="text-slate-950 font-extrabold ml-1.5">한국 측: {worksheet.studentNameKo || "이수생(대표)"}</span>
              <span className="text-slate-500 mx-2">/</span>
              <span className="text-slate-950 font-extrabold">일본 측: {worksheet.studentNameJa || "공동집필인원"}</span>
            </p>

            <div className="bg-white/80 p-4 rounded-xl border border-amber-201 mt-4 text-[11px] sm:text-xs leading-relaxed text-slate-650 italic">
              <strong>합의 원고 초록:</strong> {worksheet.coorAuthorText}
            </div>

            <div className="bg-amber-100/40 p-4 rounded-xl border border-amber-200/60 mt-4 text-xs font-serif text-amber-900 leading-relaxed">
              <strong>학술 평가위 사료 검증 의견:</strong> {worksheet.evaluatorOpinion}
            </div>
          </div>

          <div className="space-y-2 text-center pt-2">
            <p className="text-xs sm:text-sm text-slate-700 font-bold">위 공동 원고는 1차 고문서 증거에 성실히 입각하여 동해 평화를 지향하였음을 엄정 위원회 명의로 공증합니다.</p>
            <p className="text-xs text-slate-500 font-mono">발급일시: {new Date().toLocaleDateString()} / 발급번호: DOKDO-2026-COOR</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <div className="text-center font-serif font-black text-slate-850 border-t border-slate-350 pt-2 min-w-[120px] text-xs">
              한국 역사지리 공증위원
            </div>
            <div className="text-center font-serif font-black text-slate-850 border-t border-slate-350 pt-2 min-w-[120px] text-xs">
              대한민국 융합평화교육위
            </div>
          </div>

          <div className="pt-6 border-t border-amber-200 flex justify-center gap-4">
            <button
              onClick={handlePrintCertificate}
              className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> 주권 보고서/인증서 출력 및 PDF 소장
            </button>
            <button
              onClick={() => { setSubmitted(false); }}
              className="px-4 py-2 border border-slate-300 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-all cursor-pointer"
            >
              제출 창 닫기
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
