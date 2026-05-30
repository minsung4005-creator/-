/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, HelpCircle, MapPin, Eye, EyeOff, Radio, Check, Landmark, RefreshCw } from "lucide-react";

interface GeographySectionProps {
  onComplete: () => void;
  isCompleted: boolean;
}

export default function GeographySection({ onComplete, isCompleted }: GeographySectionProps) {
  // 육안 관측성 시뮬레이션 상태
  const [altitude, setAltitude] = useState<number>(30); // 관측자 고도 (m)
  const [weather, setWeather] = useState<"clear" | "cloudy" | "foggy">("clear");

  // 지구 곡률 계산법에 따라 맑은 날 최대 가시거리 계산식: d = 3.57 * sqrt(h)  (기본 기하학 굴절 고려하면 대략 3.85 * sqrt(h) ~ 4.12 * sqrt(h))
  // 울릉도의 성인봉 고도는 984m 이며 비탈면 고지대(약 100m~300m) 또는 정상 관측 가능.
  // 시뮬레이터에서는 관측지점(울릉도 vs 오키섬)을 선택하여 곡률 가시 거리를 체감할 수 있게 함.
  const [targetLocation, setTargetLocation] = useState<"ulleung" | "oki">("ulleung");

  // 영해, 영공, 영토 등 탭 수자
  const [activeZone, setActiveZone] = useState<string>("territory");

  // 시뮬레이터 결과값 계산
  const observerAltitude = targetLocation === "ulleung" ? altitude * 3 : altitude; // 울릉도는 최대 984m 산이 있고 오키섬은 상대적으로 낮음(고도 배율 적용)
  const maxVisualHorizon = parseFloat((3.85 * Math.sqrt(observerAltitude)).toFixed(1));
  const distanceToDokdo = targetLocation === "ulleung" ? 87.4 : 157.5; // km
  const isDokdoVisible = maxVisualHorizon >= distanceToDokdo && weather === "clear";

  const zones = {
    territory: {
      title: "영토 (Territory)",
      badge: "주권 행사 육지",
      desc: "국가 영역의 기초가 되는 주권의 대상 토지로서, 독도는 경상북도 울릉군 울릉읍 독도리 1~96번지에 해당하는 엄연한 대한민국의 행정 영토입니다.",
      detail: "총 187,554㎡ 면적으로 동도(73,297㎡), 서도(88,740㎡)와 그 주변의 89개 크고 작은 부속 바위섬들로 완벽히 획정되어 있어 국회가 제정하는 법률과 자치입법권이 완전하게 집행되는 국토의 동쪽 끝입니다."
    },
    territorialSea: {
      title: "영해 (Territorial Sea)",
      badge: "기선으로부터 12해리",
      desc: "영토에 인접한 해역으로 주권이 미치는 수역 범위입니다. 우리나라는 독도 영해 기선으로부터 12해리(약 22km)까지 독자 영해를 완벽히 선포하여 관리 중입니다.",
      detail: "대한민국 해양경찰 및 동해어업관리단은 독도 기선 12해리의 영해 주권을 철통같이 수호하며, 허가받지 않은 외국 어선의 무단 침범 및 불법 어로 행위를 강력히 나포 및 단속해 오고 있습니다."
    },
    airspace: {
      title: "영공 (Airspace)",
      badge: "영토와 영해의 상공",
      desc: "영토 및 영해의 수직 상공(대기권 영역)을 의미하며, 독도 상공은 대한민국 공군의 방공식별구역(KADIZ) 및 비행정보구역에 확고하게 귀속됩니다.",
      detail: "우리 군의 전투기와 공중 조기경보통제기가 상시 순찰하며, 외국의 미식별 군용기가 동해 및 독도 영공 부근에 무단 진입할 경우 즉각 전술 조치와 영공 밖 이탈 요격 비행을 통해 주권을 수호합니다."
    },
    eez: {
      title: "배타적 경제수역 (EEZ)",
      badge: "최대 200해리 경제권",
      desc: "영해 기선으로부터 최대 200해리 범위 중 영해를 제외한 수역입니다. 천연자원의 탐사, 개발, 어업 및 환경 보호 활동에 완벽한 배타적 권한이 주어집니다.",
      detail: "독도와 울릉도 일대는 한류와 난류가 교차하여 수산 자원이 엄청나게 풍부한 조경수역이며, 해저에는 청정 에너지 자원인 '메탄하이드레이트'와 심해 해양 심층수 등이 광범위하게 축적되어 있어 경제 가치가 매우 뛰어납니다."
    }
  };

  return (
    <div className="space-y-12">
      {/* 1. 인트로 카드 및 요약 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-150 text-blue-700 rounded-xl">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">1차시: 독도의 지리적 특성과 영역의 이해</h2>
            <p className="text-xs sm:text-sm text-slate-500">독도가 대한민국의 영외 국토임을 이해하는 물리적·법적 기틀을 마련해 봅시다.</p>
          </div>
        </div>

        {/* 팩트 메트릭 그리드 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-between">
            <span className="text-xs text-slate-400 font-medium">위치 (동도 기준)</span>
            <div className="mt-2 space-y-0.5">
              <p className="text-sm font-bold text-slate-800">북위 37°14′26.8″</p>
              <p className="text-sm font-bold text-slate-800 font-mono text-xs">동경 131°52′10.4″</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-between">
            <span className="text-xs text-slate-400 font-medium font-sans">총면적 및 구성</span>
            <div className="mt-2 space-y-0.5">
              <p className="text-sm font-bold text-slate-800">187,554 ㎡</p>
              <p className="text-xs text-slate-500">동도, 서도, 부속 도서 89개</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-between">
            <span className="text-xs text-slate-400 font-medium">최단 이웃 도서</span>
            <div className="mt-2 space-y-0.5">
              <p className="text-sm font-bold text-slate-800 text-blue-600">울릉도 - 87.4 km</p>
              <p className="text-xs text-slate-500">일본 오키섬 - 157.5 km</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-between">
            <span className="text-xs text-slate-400 font-medium">고유 도로명 주소</span>
            <div className="mt-2 space-y-0.5">
              <p className="text-sm font-bold text-slate-800">동도 : 이사부길</p>
              <p className="text-sm font-bold text-slate-800">서도 : 안용복길</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 인터랙티브 육안 관측성 시뮬레이터 */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl text-white space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-full text-xs font-semibold">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              지리적 시뮬레이터
            </div>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">지구 곡률과 육안 관측성 역사적 의의 검증</h3>
            <p className="text-xs text-slate-400">지리학에서 육안 관측 가능 여부는 고대 정착인들의 자발적 영토 인지 범위를 뜻하는 핵심적 법원입니다.</p>
          </div>

          <div className="flex bg-slate-800 rounded-xl p-1 shrink-0">
            <button
              onClick={() => { setTargetLocation("ulleung"); setAltitude(50); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                targetLocation === "ulleung" ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              울릉도에서 독도 바라보기
            </button>
            <button
              onClick={() => { setTargetLocation("oki"); setAltitude(50); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                targetLocation === "oki" ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              일본 오키섬에서 바라보기
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 시뮬레이션 인터랙티브 조크 */}
          <div className="lg:col-span-4 space-y-6 bg-slate-950/50 p-5 rounded-2xl border border-slate-850">
            {/* 고도 슬라이더 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">관측자 고도 (해발고도)</span>
                <span className="text-blue-400 font-bold font-mono">{observerAltitude} m</span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="5"
                value={altitude}
                onChange={(e) => setAltitude(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>해안가 (저지대)</span>
                {targetLocation === "ulleung" ? (
                  <span>울릉 산악 지대 (최대 750m)</span>
                ) : (
                  <span>오키섬 정상 (최대 250m)</span>
                )}
              </div>
            </div>

            {/* 날씨 변경 */}
            <div className="space-y-3">
              <span className="text-xs text-slate-300 font-medium block">기상 상태</span>
              <div className="grid grid-cols-3 gap-2">
                {(["clear", "cloudy", "foggy"] as const).map((w) => (
                  <button
                    key={w}
                    onClick={() => setWeather(w)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      weather === w
                        ? "bg-slate-800 border-blue-500 text-blue-400 shadow-inner"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {w === "clear" ? "맑음 (수평선)" : w === "cloudy" ? "흐림" : "해무 자욱"}
                  </button>
                ))}
              </div>
            </div>

            {/* 수학적 검증 현황 */}
            <div className="border-t border-slate-800/80 pt-4 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">지구 곡률 한계 가시거리:</span>
                <span className="font-mono text-slate-200 font-semibold">{maxVisualHorizon} km</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">독도까지의 실제 물리적 거리:</span>
                <span className="font-mono text-slate-200 font-semibold">{distanceToDokdo} km</span>
              </div>

              {/* 가시 판정 결과 */}
              <div className={`mt-3 p-3 rounded-xl border text-center ${
                isDokdoVisible 
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                  : "bg-rose-500/10 border-rose-500/30 text-rose-400"
              }`}>
                <div className="font-bold flex items-center justify-center gap-1.5 text-xs text-center">
                  {isDokdoVisible ? (
                    <>
                      <Eye className="w-4 h-4 shrink-0" />
                      육안 관측 가능 (독도 식별!)
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4 shrink-0" />
                      육안 관측 불가 (완전히 숨겨짐)
                    </>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-1 text-center">
                  {isDokdoVisible 
                    ? "울릉도 고지대에선 독도가 또렷이 수평선 위 안착되어 자발적 생활권으로 인식되었습니다."
                    : "일본 오키섬에서는 지구의 둥근 모서리에 가려져 날씨가 아무리 맑아도 독도를 결코 볼 수 없습니다."}
                </p>
              </div>
            </div>
          </div>

          {/* 비주얼 가시화 가이드 */}
          <div className="lg:col-span-8 bg-slate-950 rounded-2xl p-5 border border-slate-850 h-full flex flex-col justify-between min-h-[300px]">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <Radio className="w-3.5 h-3.5 text-blue-400" />
              동해상 육안 관측 가시성 시뮬레이션 다이어그램
            </span>

            {/* 시뮬레이터 비주얼 도면 */}
            <div className="relative flex-1 flex items-end justify-between py-6 overflow-hidden min-h-[220px]">
              {/* 바다 수평선 라인 */}
              <div className="absolute bottom-6 left-0 right-0 h-0.5 bg-sky-800"></div>
              {/* 파도 애니메이션 */}
              <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-slate-900 to-sky-950 opacity-40"></div>

              {/* 왼쪽: 관측자 위치 (울릉 혹은 오키) */}
              <div className="relative z-10 flex flex-col items-center pl-4">
                <div className="h-28 w-16 bg-gradient-to-t from-slate-700 to-slate-800 rounded-t-full border border-slate-600 flex items-end justify-center relative shadow-lg">
                  {/* 관측자 캐릭터/눈동자 아이콘 */}
                  <div 
                    className="absolute transition-all duration-300 flex flex-col items-center" 
                    style={{ bottom: `${altitude * 0.35 + 10}px` }}
                  >
                    <div className="bg-blue-500 text-white p-1 rounded-full animate-bounce shadow">
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[9px] bg-slate-900 text-slate-300 px-1 py-0.5 rounded border border-slate-700 whitespace-nowrap mt-1">
                      고도 {observerAltitude}m
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold mt-2 text-slate-300">
                  {targetLocation === "ulleung" ? "울릉도 고지대" : "일본 오키섬"}
                </span>
                <span className="text-[10px] text-slate-500">관측지</span>
              </div>

              {/* 시각 시야 레이저 선 */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {isDokdoVisible ? (
                  <line
                    x1="20%"
                    y1={`${100 - (altitude * 0.25 + 10)}%`}
                    x2="85%"
                    y2="80%"
                    stroke="#10B981"
                    strokeWidth="1.5"
                    strokeDasharray="6,4"
                  />
                ) : (
                  // 지구 곡률 가림선
                  <>
                    <path
                      d={`M 100 ${220 - (altitude * 0.25 + 10)} Q 230 180 340 220`}
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="1.5"
                      strokeDasharray="4,4"
                    />
                  </>
                )}
              </svg>

              {/* 지구 곡률 산맥 표현 중심부 */}
              <div className="absolute left-1/2 bottom-5 transform -translate-x-1/2 flex flex-col items-center">
                <div className="w-24 h-12 bg-sky-900/30 rounded-t-full border-t border-sky-800/40 flex items-center justify-center">
                  <span className="text-[10px] text-slate-400 font-mono tracking-tight">수평선 (곡률)</span>
                </div>
              </div>

              {/* 오른쪽: 독도 */}
              <div className="relative z-10 flex flex-col items-center pr-4">
                <div 
                  className={`flex items-end gap-1 transition-all duration-500 ${
                    isDokdoVisible ? "opacity-100 scale-100" : "opacity-25 scale-90 translate-y-3"
                  }`}
                >
                  {/* 동도 서도 형상화 */}
                  <div className="w-8 h-10 bg-slate-600 rounded-t-lg border border-slate-500 shadow relative">
                    <span className="absolute top-1 left-1 text-[8px] bg-slate-900/80 px-0.5 rounded text-slate-400">서도</span>
                  </div>
                  <div className="w-10 h-14 bg-slate-500 rounded-t-xl border border-slate-400 shadow relative">
                    <span className="absolute top-1 right-1 text-[8px] bg-slate-900/80 px-0.5 rounded text-slate-400">동도</span>
                    {/* 태극기 아이콘 대안 */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-3 bg-white border border-slate-400 flex flex-col justify-between py-0.5 px-1 shadow-sm rounded-sm">
                      <div className="w-full h-1 bg-red-500 rounded-sm"></div>
                      <div className="w-full h-1 bg-blue-500 rounded-sm"></div>
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold mt-2 text-slate-300">대한민국 독도</span>
                <span className="text-[10px] text-slate-500">거리: {distanceToDokdo}km</span>
              </div>
            </div>

            {/* 어드바이스 설명 */}
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 leading-relaxed">
              <strong>역사학적 사실의 증명:</strong> 세종실록지리지 기재된 &ldquo;두 섬이 가까워 날씨가 맑으면 바라볼 수 있다&rdquo;라는 정보는 우리 옛 조상들이 일상적으로 독도의 존재를 울릉도에서 상존 감각했음을 지리학적으로 완벽 증빙합니다. 반면 지구 곡률 조건 상 일본 오키섬에서는 거구림과 곡률 탓 절대 볼 수 없었습니다.
            </div>
          </div>
        </div>
      </div>

      {/* 3. 영토 주권 영역 분석 카드 (아코디언) */}
      <div className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-blue-600" />
            국가 영역(Territory)의 삼요소와 독도 주권
          </h3>
          <p className="text-xs text-slate-500">국제법적으로 획정되는 주권의 범위와 독도의 헌법상 위상을 터치하여 상세히 규정해 보세요.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(zones).map(([key, zone]) => {
            const isSelected = activeZone === key;
            return (
              <button
                key={key}
                onClick={() => setActiveZone(key)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-blue-550 border-blue-600 text-white shadow-md shadow-blue-100"
                    : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/50"
                }`}
              >
                <span className={`text-[10px] font-bold tracking-wider uppercase block mb-1 ${isSelected ? 'text-blue-105' : 'text-slate-400'}`}>
                  {zone.badge}
                </span>
                <h4 className={`text-sm sm:text-base font-bold ${isSelected ? 'text-white' : 'text-slate-800'}`}>{zone.title}</h4>
              </button>
            );
          })}
        </div>

        {/* 선택된 영역의 상세 분석 설명 박스 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeZone}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 sm:p-8 space-y-3"
          >
            <div className="flex items-center gap-2">
              <div className="px-2.5 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                {zones[activeZone as keyof typeof zones].badge}
              </div>
              <h4 className="text-base sm:text-lg font-extrabold text-slate-800">
                {zones[activeZone as keyof typeof zones].title} 독도의 구체적 법적 지위
              </h4>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed font-semibold">
              {zones[activeZone as keyof typeof zones].desc}
            </p>
            <div className="bg-white rounded-2xl p-4 border border-blue-200/50 text-xs sm:text-sm text-slate-550 leading-relaxed space-y-1.5 shadow-sm">
              <strong className="text-slate-800 block">상세 분석 내용:</strong>
              {zones[activeZone as keyof typeof zones].detail}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4. 도로명 지도 및 주소 체계 수렴 */}
      <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-block px-2.5 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold tracking-tight">
            상주하는 우리의 주소 체계
          </div>
          <h3 className="text-lg sm:text-2xl font-black text-slate-800 leading-tight">
            독도는 상주 인구와 국가 안전 경비원이 사는 엄연한 유인도(有人島)입니다
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            독도는 행정안전부에서 공식 도로명을 부여받을 만큼 완성도 높은 독립 주소 체계를 가지고 있습니다. 우리 주민뿐 아니라 독도를 수호하는 대한민국 독도경비대원, 그리고 등대 관리원 등이 영주 거주하며 평화로운 실효적 주권을 과시하고 있습니다.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping"></div>
                <h4 className="text-sm font-bold text-slate-850">동도 : 이사부길 (Isabu-gil)</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                신라 지증왕 시대(512년) 우산국을 한반도 영토로 편입한 역사적 명장 <strong>&apos;이사부&apos;</strong> 장군의 기백을 기렸습니다. 독도경비대, 독도 우체통, 독도등대, 한반도바위 등이 위치합니다.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-ping"></div>
                <h4 className="text-sm font-bold text-slate-850">서도 : 안용복길 (Anyongbok-gil)</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                조선 숙종 시대 일본 막부에 맞서 철저한 민간 평화 외교로 우리 영유를 수호해 낸 위대한 인물 <strong>&apos;안용복&apos;</strong> 선생을 기렸습니다. 독도의 실제 주민숙소와 담수 식용 식수원인 핵심 &apos;물골&apos;이 존재합니다.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-blue-900 to-indigo-950 p-6 rounded-2xl border border-blue-800 text-white text-center space-y-4">
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto border border-blue-400">
            <MapPin className="w-8 h-8 text-blue-400" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold tracking-wider text-blue-300 uppercase">국가 상징 우편물 주소 지정</h4>
            <p className="text-xs font-semibold text-slate-300">경상북도 울릉군 울릉읍 독도리 1 ~ 96</p>
            <p className="text-xs font-mono text-blue-400 mt-1">우편번호: 40240</p>
          </div>
          <div className="text-xs text-slate-400 leading-relaxed px-2">
            &ldquo;동도 이사부길 55&rdquo;(독도경비대) 또는 &ldquo;서도 안용복길 3&rdquo;(독도 주민숙소)를 통해 실제 국민들의 우편물이 실시간 안전 수송 및 배송되고 있습니다.
          </div>
        </div>
      </div>

      {/* 학습 완료 체크 바 */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 pt-8 gap-4">
        <div className="text-slate-500 text-xs sm:text-sm">
          {isCompleted ? (
            <span className="text-emerald-600 font-bold flex items-center gap-1.5">
              <Check className="w-4 h-4" /> 1차시 학습이 정상 마스터되었습니다. 2차시 탭으로 넘어가 사료를 깊이 탐구해 보세요!
            </span>
          ) : (
            <span>지리적 거리 통계와 가시성 시뮬레이션 원리를 이해했다면 마스터 상태로 저장하세요.</span>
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
          {isCompleted ? "학습 완료됨 (다시 확인)" : "1차시 학습 완료 인증하기"}
        </button>
      </div>

    </div>
  );
}
