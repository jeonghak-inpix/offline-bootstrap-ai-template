#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { applyScript } from './generator.js';

const OLLAMA_API = 'http://localhost:11434/api/generate';
const MODEL = 'qwen2.5-coder:7b';

/**
 * 자연어 → DSL 생성 → HTML 적용을 한 번에 처리
 */
async function autoGenerate(naturalLanguage, targetFile = 'public/index.html') {
  // 1. 시스템 프롬프트 로드
  const promptPath = path.resolve('scripts/prompt.txt');
  const systemPrompt = fs.readFileSync(promptPath, 'utf8');

  // 2. Ollama API 호출
  console.log('🤖 AI가 DSL을 생성 중입니다...');
  console.log('💡 모델 로딩 및 추론 중 (10-30초 소요)...\n');

  const fullPrompt = `${systemPrompt}\n\n사용자 요구사항:\n${naturalLanguage}\n\nDSL 출력:`;

  // 진행 표시
  const spinner = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let spinnerIdx = 0;
  const spinnerInterval = setInterval(() => {
    process.stdout.write(`\r${spinner[spinnerIdx++ % spinner.length]} 생성 중...`);
  }, 100);

  const response = await fetch(OLLAMA_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt: fullPrompt,
      stream: true,
      options: { temperature: 0.2, top_p: 0.9 },
    }),
  });

  if (!response.ok) {
    clearInterval(spinnerInterval);
    process.stdout.write('\r');
    throw new Error(`Ollama API 오류: ${response.status}`);
  }

  // 스트리밍 응답 처리
  let dsl = '';
  for await (const chunk of response.body) {
    const text = new TextDecoder().decode(chunk);
    const lines = text.split('\n').filter(Boolean);

    for (const line of lines) {
      try {
        const json = JSON.parse(line);
        if (json.response) dsl += json.response;
        if (json.done) {
          clearInterval(spinnerInterval);
          process.stdout.write('\r✓ 생성 완료!     \n\n');
        }
      } catch (e) {
        // Ignore abort errors
      }
    }
  }

  // 3. DSL 정리
  dsl = dsl.replace(/```[\w]*\n?/g, '').trim();

  console.log('✅ DSL 생성 완료:\n');
  console.log(dsl);
  console.log('\n📝 HTML에 적용 중...\n');

  // 4. HTML에 적용
  applyScript(dsl, path.resolve(targetFile));

  console.log(`✅ ${targetFile}에 적용 완료!`);
  console.log('\n미리보기: python3 -m http.server 5173');
}

// CLI
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log(`
사용법:
  node gen/ai-auto.js "<자연어 요구사항>" [HTML파일]

예시:
  node gen/ai-auto.js "쇼핑몰 메인 페이지 만들어줘"
  node gen/ai-auto.js "관리자 대시보드" public/admin.html

주의: Ollama 서버가 실행 중이어야 합니다 (ollama serve)
`);
  process.exit(0);
}

const naturalLanguage = args[0];
const targetFile = args[1] || 'public/index.html';

autoGenerate(naturalLanguage, targetFile).catch((err) => {
  console.error('❌ 오류:', err.message);
  if (err.cause?.code === 'ECONNREFUSED') {
    console.error('   Ollama 서버를 실행해주세요: ollama serve');
  }
  process.exit(1);
});
