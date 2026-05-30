/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Landmark, AlertTriangle, ShieldCheck, HelpCircle, Check, Play, RefreshCw, Bookmark } from "lucide-react";
import { QUIZ_QUESTIONS } from "../constants";

interface ModernSectionProps {
  onComplete: () => void;
  isCompleted: boolean;
}

export default function ModernSection({ onComplete, isCompleted }: ModernSectionProps) {
  // 퀴즈 엔진 상태 개요
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // 퀴즈 답안 제출 처리
  const handleOptionSelect = (option: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(option);
  };

  const handleNextOrSubmit = () => {
    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIdx];

    if (!isAnswerSubmitted) {
      // 채점
      if (selectedOption === currentQuestion.answer) {
        setScore((prev) => prev + 1);
      }
      setIsAnswerSubmitted(true);
    } else {
      // 다음 단계 혹은 완료
      if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuestionIdx((prev) => prev + 1);
        setSelectedOption(null);
        setIsAnswerSubmitted(false);
      } else {
        setQuizFinished(true);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-12 animate-fade-in">
      {/* 3차시 도록 헤더 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-150 text-blue-700 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">3차시: 현대 독도 갈등의 전개와 평화적 상생 방안</h2>
            <p className="text-xs sm:text-sm text-slate-500">전후 질서 재편 속에 배태된 분쟁 구조와 실효적 영유 수호 노력의 연원을 배웁니다.</p>
          </div>
        </div>
        <p className="text-slate-605 text-sm leading-relaxed max-w-4xl">
          제2차 세계대전에서 연합국이 승리하며 우리 국권이 온전히 수여되는 복원 과정 속에, 샌프란시스코 강화 조약의 교묘한 &apos;명칭 누락의 비극&apos;과 독도를 기점으로 설정하지 못한 한일 해양 영역의 중의성 등이 오늘날 일본 영유권 요구 도발의 배경이 되었습니다. 이 갈등의 복잡한 구조를 평화적 지성으로 이해해 봅시다.
        </p>
      </div>

      {/* 1. 샌프란시스코 조약 공백 vs 대조 판결 인포그래픽 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-100 border border-emerald-200 text-emerald-700 rounded-full text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              1단계: 연합국 공인 승소 판결
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight">
              연합국최고사령관 지령 (SCAPIN) 제677호
            </h3>
            <span className="text-xs font-semibold text-slate-400 font-mono block">1946년 1월 29일 전격 시행</span>
            <p className="text-sm text-slate-600 leading-relaxed font-semibold">
              일본 패망 후 연합국 최고사령부는 일본 강제 군사 배제를 공식 집행하며 그 자국 행정 범위 한계를 지도화했습니다. 이때 분명하게 <strong>&ldquo;울릉도, 제주도, 그리고 독도(Liancourt Rocks)&rdquo;를 일본 고유 국토 범위 밖으로 완전히 배제</strong>해 대한민국 주권 행정령으로 선고 및 이양 인계했습니다.
            </p>
          </div>
          <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-xs text-emerald-800 leading-relaxed font-medium">
            <strong>역사적 쐐기:</strong> 제2차 세대전 전후 처리 원칙 속 연합국이 공인한 '최초 공식 조약 지령'은 독도가 우리 민족의 회복된 고유 국권 영토임을 명징하게 조율했습니다.
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-rose-100 border border-rose-200 text-rose-700 rounded-full text-xs font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              2단계: 조약 조문의 법적 루프홀
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight">
              샌프란시스코 강화조약의 맹점과 누락
            </h3>
            <span className="text-xs font-semibold text-slate-400 font-mono block">1951년 9월 8일 국가조약 영구 체결</span>
            <p className="text-sm text-slate-600 leading-relaxed font-semibold">
              평화 조약 초기 초안에는 일본이 주권을 영구 포기할 영토 목록에 독도를 뚜렷하게 명시했습니다. 그러나 일본 측의 치열한 대미 행정 로비 공작으로 말미암아, 최종 영토 포기 제2조 (a)항에선 <strong>&ldquo;제주도, 거문도, 울릉도를 포함한 한국의 권리 폭리&rdquo;</strong>라며 대표 소속 섬들만 발췌 기재되고 &apos;독도&apos; 두 글자가 본문에 기재되지 못하는 문서 공백이 연출되었습니다.
            </p>
          </div>
          <div className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-100 text-xs text-rose-850 leading-relaxed font-medium">
            <strong>일본 억지 주장의 빌미:</strong> 일본 정부는 오늘날까지 이 명문상의 명칭 누락을 트집 잡아 독도를 침습적 분쟁 지역화하려는 왜곡 논리의 근간으로 악용하고 있습니다.
          </div>
        </div>
      </div>

      {/* 2. 주권 수호의 위대한 사료 (이승만 평화선 & 독도의용수비대 비주얼) */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 text-white space-y-6 shadow-xl">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            온몸으로 동해 안보 울타리를 지켜낸 애국 주권 수호대
          </h3>
          <p className="text-xs text-slate-450">한반도의 역사적 수호 기치와 용기 있는 민간 국방의 가치</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-3">
            <span className="text-[10px] font-extrabold tracking-widest text-blue-400 uppercase">이승만 평화선 (Rhee Line)</span>
            <h4 className="text-sm sm:text-base font-bold text-white">해외 불법 어선 차단 및 영해 주권 실질 관제 선포</h4>
            <span className="text-[11px] text-slate-500 font-mono block">1952년 1월 18일 공식 발표</span>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              샌프란시스코 조약 공백이 발생하자 6.25 전란 와중에도 이승만 대통령은 전격적으로 한반도 주변 공해 상에 강력한 경계 해역선인 &apos;평화선&apos;을 그었습니다. 이 경계 내에 독도를 단단히 포함시키고, 침범해 어업 질서를 무너뜨리는 백여 척 이상의 일본 순시선과 무단 조업선들을 과감히 납수 나포해 조약 공백의 위기를 실효 주권 행위로 진화시켰습니다.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-3">
            <span className="text-[10px] font-extrabold tracking-widest text-teal-400 uppercase">독도의용수비대 (Dokdo Volunteer Garrison)</span>
            <h4 className="text-sm sm:text-base font-bold text-white">동해 고립무원의 영토를 평화 목포로 지켜낸 민간 영웅들</h4>
            <span className="text-[11px] text-slate-500 font-mono block">1953년 ~ 1956년 연합 수비</span>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              6.25 전란의 소용돌이를 틈타 일본 순시선이 기습 내습해 말뚝을 박는 도발을 개시하자, 울릉도 상이군인 홍순칠 대장을 필두로 33명의 울릉 청년들이 자발적인 정예 의용대를 창설했습니다. 무기도 없던 척박한 거친 바위섬에서 <strong>목재 가짜 박격포를 깎아 주둔 위장하고 실제 소총으로 일본 순시 함정을 정면 격퇴해 가며</strong> 독도를 실질 사구 지배하는 초석을 피와 담으로 개척했습니다.
            </p>
          </div>
        </div>
      </div>

      {/* 3. 신한일어업협정 도식 개요 */}
      <div className="bg-slate-55 border border-slate-205 rounded-3xl p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-indigo-600" />
          신한일어업협정(1998년) 체결과 갈등의 고착화
        </h3>
        <p className="text-sm text-slate-650 leading-relaxed">
          1994년 유엔 해양법 협약(UNCLOS)의 격상으로 양국이 200해리 배타적 경제수역(EEZ)을 전격 선포하면서 동해 수역이 완전히 겹치게 되었습니다. 양국은 기나긴 외교 쟁송 끝에, 영유권 합의가 영원히 도출되지 않는 독도 주변 수역을 임시로 한·일 공동의 관할 및 어업 자원 소속 구역인 <strong>&apos;중간수역&apos;</strong>으로 격하시켜 공동 관리하기로 전격 합의했습니다.
        </p>
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 text-xs text-slate-505 leading-relaxed space-y-2">
          <strong>남겨진 파장:</strong> 독도가 단독 고유 경제 기점으로 공인받지 못하고 공동 중간수역 내에 소속되자, 국내에서는 영유권 양보 훼손이라는 비판 여론이 고개를 들었습니다. 한편 일본 내에선 이 공백을 틈타 지방 자치단체인 시마네현 조례로 <strong>&apos;다케시마의 날(2월 22일)&apos;</strong>을 졸속 제정하고, 학생들의 초·중·고 역사 교과서 전체에 독도를 &apos;한국이 비법적으로 무단 점령해 오고 있다&apos;며 역사 왜곡 날조 교육의 전초 기지로 변환시켰습니다.
        </div>
      </div>

      {/* 4. 형성 평가 퀴즈 엔진 (Quiz Engine Component) */}
      <div className="bg-blue-900 text-white rounded-3xl p-6 sm:p-8 border border-blue-800 shadow-xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-700/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-2.5 border-b border-blue-800 pb-4">
          <HelpCircle className="w-6 h-6 text-blue-300 shrink-0" />
          <div>
            <h3 className="text-base sm:text-lg font-bold">3차시 배움 정리: 독도 영외권 형성 평가</h3>
            <p className="text-xs text-blue-200">앞서 배운 지리학 및 역사학적 사실들을 정확히 복습해 보세요.</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!quizFinished ? (
            <motion.div
              key={currentQuestionIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-blue-300 font-mono tracking-widest block uppercase">
                  QUESTION 0{currentQuestionIdx + 1} OF 03
                </span>
                <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {QUIZ_QUESTIONS[currentQuestionIdx].question}
                </h4>
              </div>

              {/* 보기 선택 */}
              <div className="grid grid-cols-1 gap-3">
                {QUIZ_QUESTIONS[currentQuestionIdx].options.map((option, idx) => {
                  const isSelected = selectedOption === option;
                  const isCorrect = option === QUIZ_QUESTIONS[currentQuestionIdx].answer;
                  
                  let optionStyles = "bg-blue-950/60 border-blue-800 text-slate-200 hover:bg-blue-955 hover:border-blue-700";
                  if (isSelected && !isAnswerSubmitted) {
                    optionStyles = "bg-blue-650 border-white text-white font-bold ring-2 ring-white/20";
                  } else if (isAnswerSubmitted) {
                    if (isCorrect) {
                      optionStyles = "bg-emerald-600 border-emerald-500 text-white font-extrabold";
                    } else if (isSelected) {
                      optionStyles = "bg-rose-600 border-rose-500 text-white font-bold";
                    } else {
                      optionStyles = "bg-blue-950/20 border-blue-900/40 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      disabled={isAnswerSubmitted}
                      className={`w-full text-left p-4 rounded-xl border transition-all text-xs sm:text-sm flex items-center justify-between cursor-pointer ${optionStyles}`}
                    >
                      <span>{option}</span>
                      {isAnswerSubmitted && isCorrect && <Check className="w-4 h-4 shrink-0 text-white font-black" />}
                    </button>
                  );
                })}
              </div>

              {/* 해설 등장 */}
              {isAnswerSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-950/50 rounded-2xl p-4 border border-blue-800 text-xs text-blue-200 leading-relaxed font-semibold transition-all"
                >
                  <strong className="text-white block mb-1">💡 정답 해설:</strong>
                  {QUIZ_QUESTIONS[currentQuestionIdx].explanation}
                </motion.div>
              )}

              {/* 제출 및 다음 버튼 */}
              <div className="flex justify-end">
                <button
                  onClick={handleNextOrSubmit}
                  disabled={selectedOption === null}
                  className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                    selectedOption === null
                      ? "bg-blue-950 text-blue-500 cursor-not-allowed border border-blue-900"
                      : "bg-white text-blue-900 hover:bg-blue-50 hover:scale-103"
                  }`}
                >
                  {!isAnswerSubmitted ? (
                    <>
                      답안 채점하기 <Play className="w-3.5 h-3.5 fill-blue-900" />
                    </>
                  ) : currentQuestionIdx < QUIZ_QUESTIONS.length - 1 ? (
                    "다음 문제로 이동"
                  ) : (
                    "퀴즈 최종 제출하기"
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6"
            >
              <div className="w-20 h-20 bg-blue-800/60 rounded-full border border-blue-600 flex items-center justify-center mx-auto text-4xl font-extrabold animate-pulse">
                {score}/3
              </div>

              <div className="space-y-2">
                <h4 className="text-xl sm:text-2xl font-black text-white">독도 영태 수권 형성 평가 완료!</h4>
                <p className="text-xs sm:text-sm text-blue-200 max-w-lg mx-auto leading-relaxed">
                  {score === 3 
                    ? "축하합니다! 독도의 지리학적 핵심 원리와 역사적 공문서의 핵심 맥락을 완벽히 마스터하셨습니다!" 
                    : "우리가 독도 주권 수호의 대변인이 되기 위해 오답 노트를 꼼꼼히 짚어보세요!"}
                </p>
              </div>

              <button
                onClick={resetQuiz}
                className="px-5 py-2.5 bg-blue-800 border border-blue-700 hover:bg-blue-700 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> 다시 테스트 도전하기
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 학습 완료 체크 바 */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 pt-8 gap-4">
        <div className="text-slate-500 text-xs sm:text-sm">
          {isCompleted ? (
            <span className="text-emerald-600 font-bold flex items-center gap-1.5">
              <Check className="w-4 h-4" /> 3차시 현대 독도 역사 수호 학습 및 형성 평가를 완료했습니다! 이제 마지막으로 한일 학생들이 가상으로 공동 집필하는 수업 활동지(4차시)를 진행해 보세요.
            </span>
          ) : (
            <span>현대 안보 흐름과 평가 퀴즈 엔진을 정상으로 이수하셨다면 3차시의 완료 도장을 밟아 기록하세요!</span>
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
          {isCompleted ? "학습 완료됨 (다시 확인)" : "3차시 학습 완료 인증하기"}
        </button>
      </div>

    </div>
  );
}
