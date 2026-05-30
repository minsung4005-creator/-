/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LessonStatus {
  lesson1: boolean;
  lesson2: boolean;
  lesson3: boolean;
  lesson4: boolean;
}

export interface WorksheetData {
  studentNameKo: string;
  studentNameJa: string;
  lessonTitle: string;
  coorAuthorText: string;
  feedback: {
    hasSaju: boolean; // 세종실록지리지 등 한/일 역사 사료 언급 여부
    hasTeijokan: boolean; // 태정관 지령 포함 여부
    isObjective: boolean; // Fact 중심 서술 여부
    lengthOk: boolean; // 분량 준수 여부
    issues: string[];
  };
  submittedAt?: string;
  evaluatorOpinion: string;
}

export interface DiscussionData {
  q1: string;
  q2: string;
  q3: string;
}

export interface TimelineItem {
  id: number;
  year: string;
  title: string;
  description: string;
  detail: string;
  badge: "KR" | "JP" | "CONFLICT" | "PEACE";
}

export interface DocumentItem {
  id: string;
  title: string;
  year: string;
  author: string;
  sourceType: "KR" | "JP";
  originalText: string;
  translation: string;
  significance: string;
  highlights: string[];
}

export interface MapItem {
  id: string;
  title: string;
  year: string;
  author: string;
  origin: "조선" | "일본";
  features: string[];
  significance: string;
  imageUrl?: string;
}
