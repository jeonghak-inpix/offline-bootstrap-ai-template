#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { searchDocs } from './doc-embedder.js';

const OLLAMA_API = 'http://localhost:11434/api/generate';
const MODEL = 'qwen2.5-coder:7b';

/**
 * RAG: 관련 Bootstrap 문서를 검색하여 프롬프트에 추가
 */
async function generateDSLWithRAG(naturalLanguage) {
  // 1. 시스템 프롬프트 로드
  const promptPath = path.resolve('scripts/prompt.txt');
  const systemPrompt = fs.readFileSync(promptPath, 'utf8');

  // 2. 관련 Bootstrap 문서 검색
  console.log('📚 관련 Bootstrap 문서 검색 중...\n');

  let relevantDocs = '';
  try {
    const searchResults = await searchDocs(naturalLanguage, 3);

    console.log('🔍 검색된 문서:');
    searchResults.forEach((doc, idx) => {
      console.log(`  ${idx + 1}. ${doc.title} (유사도: ${(doc.score * 100).toFixed(1)}%)`);
    });
    console.log('');

    relevantDocs =
      '\n\n## 참조 문서 (Bootstrap 공식 문서에서 검색됨):\n\n' +
      searchResults.map((doc) => doc.content).join('\n\n---\n\n');
  } catch (error) {
    console.log('⚠️  문서 검색 건너뜀 (인덱스 없음 또는 오류)');
    console.log('   더 정확한 결과를 원하시면: node gen/doc-embedder.js build\n');
  }

  // 3. 향상된 프롬프트 구성
  const fullPrompt = `${systemPrompt}${relevantDocs}\n\n사용자 요구사항:\n${naturalLanguage}\n\nDSL 출력:`;

  // 4. AI 생성
  console.log('🤖 AI가 DSL을 생성 중입니다...');
  console.log('💡 모델 로딩 및 추론 중 (10-30초 소요)...\n');

  const spinner = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let spinnerIdx = 0;
  const spinnerInterval = setInterval(() => {
    process.stdout.write(`\r${spinner[spinnerIdx++ % spinner.length]} 생성 중...`);
  }, 100);

  try {
    const response = await fetch(OLLAMA_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        prompt: fullPrompt,
        stream: true,
        options: {
          temperature: 0.2,
          top_p: 0.9,
        },
      }),
    });

    if (!response.ok) {
      clearInterval(spinnerInterval);
      process.stdout.write('\r');
      throw new Error(`Ollama API 오류: ${response.status} ${response.statusText}`);
    }

    let fullResponse = '';
    for await (const chunk of response.body) {
      const text = new TextDecoder().decode(chunk);
      const lines = text.split('\n').filter(Boolean);

      for (const line of lines) {
        try {
          const json = JSON.parse(line);
          if (json.response) fullResponse += json.response;
          if (json.done) {
            clearInterval(spinnerInterval);
            process.stdout.write('\r✓ 생성 완료!     \n\n');
          }
        } catch (e) {
          // Ignore abort errors
        }
      }
    }

    clearInterval(spinnerInterval);
    return cleanDSL(fullResponse);
  } catch (error) {
    clearInterval(spinnerInterval);
    process.stdout.write('\r');

    if (error.cause?.code === 'ECONNREFUSED') {
      console.error('❌ Ollama 서버에 연결할 수 없습니다.');
      console.error('   다음 명령어로 Ollama를 실행해주세요: ollama serve');
      process.exit(1);
    }
    throw error;
  }
}

function cleanDSL(aiResponse) {
  let cleaned = aiResponse.replace(/```[\w]*\n?/g, '').trim();
  const lines = cleaned.split('\n');
  const dslLines = lines.filter((line) => {
    const trimmed = line.trim();
    return (
      trimmed &&
      !trimmed.startsWith('//') &&
      !trimmed.startsWith('#') &&
      (trimmed.startsWith('ADD') ||
        trimmed.startsWith('REPLACE') ||
        trimmed.startsWith('GROUP') ||
        trimmed.startsWith('REMOVE') ||
        trimmed.includes('USING') ||
        trimmed.match(/^\s*[;[\]]/))
    );
  });

  return dslLines.join('\n');
}

// CLI
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help')) {
    console.log(`
🚀 RAG 기반 AI DSL 생성기

사용법:
  node gen/ai-generator-rag.js "<자연어 요구사항>" [출력파일]

예시:
  node gen/ai-generator-rag.js "로그인 페이지 만들어줘" scripts/login.dsl
  node gen/ai-generator-rag.js "모달과 진행바 있는 페이지" scripts/modal-page.dsl

차이점:
  - ai-generator.js: 기본 프롬프트만 사용
  - ai-generator-rag.js: Bootstrap 문서 검색 + 프롬프트 향상 ⭐

준비사항:
  1. ollama serve
  2. ollama pull ${MODEL}
  3. ollama pull nomic-embed-text  # 임베딩 모델
  4. node gen/doc-embedder.js build  # 최초 1회 인덱스 생성

장점:
  ✅ Bootstrap 공식 문서 기반으로 정확한 코드 생성
  ✅ 복잡한 컴포넌트도 올바른 속성 사용
  ✅ 최신 Bootstrap 문법 준수
`);
    process.exit(0);
  }

  const naturalLanguage = args[0];
  const outputFile = args[1] || 'scripts/generated.dsl';

  console.log(`📝 요구사항: ${naturalLanguage}`);
  console.log(`📁 출력 파일: ${outputFile}\n`);

  const dsl = await generateDSLWithRAG(naturalLanguage);

  if (!dsl || dsl.length < 10) {
    console.error('❌ DSL 생성에 실패했습니다.');
    process.exit(1);
  }

  fs.writeFileSync(
    outputFile,
    `# 자동 생성된 DSL (RAG 사용)\n# 요구사항: ${naturalLanguage}\n\n${dsl}\n`,
    'utf8'
  );

  console.log('✅ DSL 파일이 생성되었습니다!\n');
  console.log('생성된 DSL:\n');
  console.log(dsl);
  console.log('\n다음 명령어로 적용하세요:');
  console.log(`  node gen/cli.js --file public/index.html --script ${outputFile}`);
}

main().catch((err) => {
  console.error('❌ 오류 발생:', err.message);
  process.exit(1);
});
