/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, UserCheck, Flame, HeartHandshake, Eye, Download, Save, CheckCircle, RefreshCw, AlertCircle, Sparkles, Copy, Check } from "lucide-react";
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

  // AI 소감문 생성기 전용 상태 구성
  const [aiKeywords, setAiKeywords] = useState<string>("");
  const [aiTone, setAiTone] = useState<"middle" | "high" | "emotion">("middle");
  const [aiLength, setAiLength] = useState<"short" | "standard" | "long">("standard");
  const [aiFocus, setAiFocus] = useState<"history" | "geography" | "peace">("history");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedEssay, setGeneratedEssay] = useState<string>("");
  const [aiError, setAiError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);

  const RECOMMEND_KEYWORDS = [
    "세종실록지리지",
    "태정관지령",
    "실효적 지배",
    "지리적 인접성",
    "평화 상생",
    "미래 세대 교류",
    "역사적 주권 증거",
    "신한일어업협정",
    "안용복",
    "지리적 사실",
    "해양 생태계 보호",
    "동해의 보배"
  ];

  const LOADING_MESSAGES = [
    "역사적 1차 사료(세종실록지리지, 태정관지령 등)를 고증 대조하는 중입니다...",
    "지리적 당위성과 맑은 날의 육안 관측 물리적 사실을 융합하는 중입니다...",
    "체계적인 [서론-본론-결론] 소감문 구조를 입안하고 배치하는 중입니다...",
    "비방을 버리고 청소년으로서의 긍지 높은 미래 평화 우호 지표를 가다듬는 중입니다..."
  ];

  const handleAddRecommendKeyword = (kw: string) => {
    if (!aiKeywords.trim()) {
      setAiKeywords(kw);
    } else {
      const arr = aiKeywords.split(",").map(k => k.trim()).filter(Boolean);
      if (!arr.includes(kw)) {
        setAiKeywords([...arr, kw].join(", "));
      }
    }
  };

  const generateAiEssay = async () => {
    if (!aiKeywords.trim()) {
      setAiError("소감문을 자동으로 만들기 위해 키워드를 하나 이상 입력해 주세요.");
      return;
    }
    setIsGenerating(true);
    setAiError(null);
    setGeneratedEssay("");
    
    let step = 0;
    setLoadingStep(0);
    const interval = setInterval(() => {
      step = (step + 1) % 4;
      setLoadingStep(step);
    }, 1500);

    try {
      const response = await fetch("/api/generate-essay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          keywords: aiKeywords,
          tone: aiTone,
          length: aiLength,
          focus: aiFocus,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "서버 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      }

      const data = await response.json();
      setGeneratedEssay(data.essay);
    } catch (error: any) {
      console.error("AI 소감문 생성 오류:", error);
      setAiError(error.message || "소감문 생성 중 예기치 않은 서버 수준의 오류가 발생했습니다.");
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  const handleCopyEssay = () => {
    if (!generatedEssay) return;
    navigator.clipboard.writeText(generatedEssay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

        {/* 임시 구분 단락: ✨ AI 독도 탐구 소감문 자동 Generator */}
        <div className="bg-gradient-to-br from-indigo-50/20 via-white to-blue-50/20 rounded-3xl border border-blue-150 p-6 sm:p-8 space-y-6 shadow-md shadow-blue-500/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-6 -mt-6 blur-lg"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full -ml-8 -mb-8 blur-xl"></div>
          
          <div className="relative border-b border-slate-100 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-full text-[11px] font-bold border border-indigo-200">
                  <Sparkles className="w-3 h-3 text-indigo-600 animate-pulse" />
                  AI 학술 작문 어시스턴트
                </span>
                <h3 className="text-xl font-black text-slate-850 flex items-center gap-2">
                  <Sparkles className="w-5.5 h-5.5 text-indigo-600" />
                  AI 독도 탐구 소감문 자동 작성 및 성찰기
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium font-sans">
                  수업 중 느낀 역사나 감상을 대표하는 키워드를 입력해 보세요. 사실 기반의 고증과 울림 있는 평화 소감문이 입체적으로 완성됩니다.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 relative">
            {/* 키워드 입력 */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                나만의 탐구 핵심 키워드 (쉼표로 구분하여 여러 개 작성 가능)
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="예: 태정관지령, 세종실록지리지, 평화의 섬, 미래 세대 우호"
                  value={aiKeywords}
                  onChange={(e) => setAiKeywords(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-inner block"
                />
              </div>

              {/* 추천 태그 리스트 */}
              <div className="space-y-1.5 pt-1.5">
                <span className="text-[11px] font-bold text-slate-400 block">추천 키워드 클릭 매칭:</span>
                <div className="flex flex-wrap gap-1.5 font-sans">
                  {RECOMMEND_KEYWORDS.map((kw, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleAddRecommendKeyword(kw)}
                      className="px-2.5 py-1 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 text-[11px] text-slate-600 border border-slate-200 rounded-lg font-semibold transition-all cursor-pointer select-none"
                    >
                      +{kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3단 선택 요소 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {/* 소감문 어조 */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 block">
                  소감 성향 및 연령 수준
                </label>
                <select
                  value={aiTone}
                  onChange={(e) => setAiTone(e.target.value as any)}
                  className="w-full bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/10 cursor-pointer"
                >
                  <option value="middle">중학생용 (성찰과 평이한 서술)</option>
                  <option value="high">고등학생용 (체계적·논리적 고증)</option>
                  <option value="emotion">감동/성찰형 (따뜻함과 역사 애정)</option>
                </select>
              </div>

              {/* 핵심 탐구 초점 */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 block">
                  역사지리 탐구 중점
                </label>
                <select
                  value={aiFocus}
                  onChange={(e) => setAiFocus(e.target.value as any)}
                  className="w-full bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/10 cursor-pointer"
                >
                  <option value="history">역사 사료 및 실증 고증</option>
                  <option value="geography">지리적 물리권과 자연 환경</option>
                  <option value="peace">한·일 상생 미래와 평화 협력</option>
                </select>
              </div>

              {/* 희망 분량 */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 block">
                  원하는 작성 분량
                </label>
                <select
                  value={aiLength}
                  onChange={(e) => setAiLength(e.target.value as any)}
                  className="w-full bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/10 cursor-pointer"
                >
                  <option value="short">짧게 (약 300자 내외 요약)</option>
                  <option value="standard">보통 (약 500자 내외 표준)</option>
                  <option value="long">자세히 (약 800자 이상 학술록)</option>
                </select>
              </div>
            </div>

            {/* 에러 메시지 */}
            {aiError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-850 p-3.5 rounded-xl text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-800 shrink-0" />
                <span>{aiError}</span>
              </div>
            )}

            {/* 작동 버튼 */}
            <div className="flex justify-end pt-1">
              <button
                type="button"
                disabled={isGenerating}
                onClick={generateAiEssay}
                className={`px-6 py-3 text-sm font-black rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer ${
                  isGenerating 
                    ? "bg-slate-300 text-slate-500 shadow-none cursor-not-allowed" 
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/25 active:scale-98"
                }`}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>작성 문장 다듬는 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4.5 h-4.5 animate-pulse" />
                    <span>소감문 자동 생성하기</span>
                  </>
                )}
              </button>
            </div>

            {/* 생성된 소감문 영역 */}
            {isGenerating && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-t-blue-500 border-r-indigo-500 border-indigo-200"></div>
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs text-blue-400 font-black tracking-widest uppercase font-mono">AI Writing Engine Active</p>
                  <p className="text-sm font-bold text-white transition-all duration-300 font-sans">
                    {LOADING_MESSAGES[loadingStep]}
                  </p>
                </div>
              </div>
            )}

            {generatedEssay && !isGenerating && (
              <div className="bg-amber-50/45 rounded-2xl border border-amber-200/80 p-6 sm:p-8 space-y-5 relative animate-fade-in shadow-inner">
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEssay}
                    className="p-2 bg-white rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all shadow-sm flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    title="소감문 복사하기"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 text-[10px]">복사 완료</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                        <span className="text-xs text-slate-600">복사</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("이 AI 소감문을 아래 '배움 마무리 토론'의 질문 성찰 응답(Q3)에 연동해 자동으로 옮겨 적으시겠습니까?")) {
                        setDiscussions(prev => ({
                          ...prev,
                          q3: generatedEssay
                        }));
                        const el = document.getElementById("q3-label-parent");
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                    className="p-2 bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200/60 text-indigo-700 rounded-lg transition-all shadow-sm flex items-center gap-1.5 text-xs font-extrabold cursor-pointer animate-pulse"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                    <span>성찰 질문 Q3에 채우기</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <span className="inline-flex text-[10px] bg-amber-100 text-amber-900 border border-amber-250 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    완성된 성찰 기록장
                  </span>
                  <div className="text-slate-850 leading-relaxed text-sm font-semibold whitespace-pre-wrap font-sans pr-12">
                    {generatedEssay}
                  </div>
                </div>
              </div>
            )}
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
          <div id="q3-label-parent" className="space-y-2 bg-slate-50 p-5 rounded-2xl border border-slate-200 transition-all duration-500 focus-within:ring-2 focus-within:ring-indigo-500/10">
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
