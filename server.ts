import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser to handle JSON request bodies
  app.use(express.json());

  // 1. Initialize GoogleGenAI SDK safely
  // Lazy check or safe fallback inside the endpoint
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // 2. API endpoint to generate reflection essay (소감문)
  app.post("/api/generate-essay", async (req, res) => {
    try {
      const { keywords, tone, length, focus } = req.body;

      if (!keywords || typeof keywords !== "string" || !keywords.trim()) {
        return res.status(400).json({ error: "키워드를 입력해 주세요." });
      }

      const ai = getGeminiClient();

      const userTonePrompt = 
        tone === "high" 
          ? "고등학생 및 성숙한 학술적 수준 (격식 있고 논리적인 말투)" 
          : tone === "middle" 
          ? "중학생 수준 (솔직하고 차분하며 이해하기 쉽고 성찰적인 말투)" 
          : "감동적 영감을 주는 문체 (시적이고 독도에 대한 애정이 깊이 묻어나는 따뜻한 말투)";

      const lengthGuideline = 
        length === "short" 
          ? "약 300자 내외로 핵심만 요약" 
          : length === "long" 
          ? "약 800자 이상으로 깊이 있고 짜임새 있는 긴 서술" 
          : "약 500~600자 내외의 표준적인 분량";

      const focusGuideline = 
        focus === "history"
          ? "역사적 실효 지배 증거(세종실록지리지, 태정관지령 등)와 사료적 가치를 바탕으로 역사 의식 성찰 유도"
          : focus === "geography"
          ? "지리적 인접성(오십마일 안팎의 육안 관측 등), 천혜의 해양 자원 및 자연 경관의 가치에 집중"
          : "한·일 미래 세대의 평화와 호혜의 바다 구축, 감정 배제 및 학술 팩트 중심의 상생 협력 지표";

      const systemInstruction = `너는 대한민국 영토 주권 교육 플랫폼을 지원하는 중·고등학생용 '독도 평화 교육 전문가'이자 '작문 멘토'야.
학생이 입력한 키워드를 유기적으로 엮어 품격 있고 진정성 있는 독도 학습 소감문(성찰록)을 작성해 줘.

[작성 원칙]
1. 제목: 상단에 소감문 전체 성격을 함축하는 학구직관적이고 아름다운 제목(예: '[소감문] ○○○○○○')을 하나 제시한다.
2. 구성: 서론-본론-결론의 짜임새 있는 구성을 따르고, 자연스럽게 줄바꿈(엔터)으로 문단을 분별한다.
3. 태도: 무분별한 감정적 비방이나 비속어는 절대 사용하지 않으며, 팩트와 가치 중심의 평화 지향적이고 당당한 역사 지적 상생의 태도를 정립한다.
4. 키워드 융합: 학생이 전달한 키워드들을 글 속에 가장 자연스럽고 설득력 있는 논거로 완벽하게 녹여 넣어야 한다.
5. 언어: 오직 정체되지 않은 세련된 한글(Korean)로만 대답한다.`;

      const prompt = `다음 조건들을 반영하여 독도 탐구 소감문을 전문적으로 작성해 주세요.

[제시 정보]
- 학생 입력 키워드: ${keywords}
- 타겟 어조/어휘 수준: ${userTonePrompt}
- 서술 분량: ${lengthGuideline}
- 핵심 학습 중점: ${focusGuideline}

[출력 요구]
- 위 내용을 모두 종합하여 서론, 본론, 결론을 갖춘 명품 소감문 텍스트만 출력해 주세요. 별도의 마크다운 외 부차적인 인사말이나 '네, 소감문을 작성하겠습니다' 같은 불필요한 메타 텍스트는 일체 출력하지 마세요.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.8,
        },
      });

      if (!response || !response.text) {
        throw new Error("Gemini API가 텍스트를 생성하지 못했습니다.");
      }

      res.json({ essay: response.text });
    } catch (error: any) {
      console.error("Error generating essay:", error);
      res.status(500).json({ 
        error: error.message || "소감문 생성 중 예기치 않은 오류가 발생했습니다." 
      });
    }
  });

  // 3. Setup Vite dev server middleware in development OR serve build in production
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
