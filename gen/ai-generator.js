#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const OLLAMA_API = 'http://localhost:11434/api/generate';
const MODEL = 'qwen2.5-coder:7b';

// 시스템 프롬프트 로드
const promptPath = path.resolve('scripts/prompt.txt');
const systemPrompt = fs.readFileSync(promptPath, 'utf8');

/**
 * Ollama API를 통해 자연어를 DSL로 변환 (스트리밍)
 */
async function generateDSL(naturalLanguage) {
  const fullPrompt = `${systemPrompt}\n\n사용자 요구사항:\n${naturalLanguage}\n\nDSL 출력:`;
  
  console.log('🤖 AI가 DSL을 생성 중입니다...');
  console.log('💡 모델 로딩 및 추론 중 (10-30초 소요)...\n');
  
  // 진행 표시를 위한 스피너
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
        stream: true,  // 스트리밍 모드 활성화
        options: {
          temperature: 0.2,
          top_p: 0.9,
        }
      })
    });

    if (!response.ok) {
      clearInterval(spinnerInterval);
      process.stdout.write('\r');
      throw new Error(`Ollama API 오류: ${response.status} ${response.statusText}`);
    }

    // 스트리밍 응답 처리
    let fullResponse = '';
    const reader = response.body;
    
    for await (const chunk of reader) {
      const text = new TextDecoder().decode(chunk);
      const lines = text.split('\n').filter(Boolean);
      
      for (const line of lines) {
        try {
          const json = JSON.parse(line);
          if (json.response) {
            fullResponse += json.response;
          }
          if (json.done) {
            clearInterval(spinnerInterval);
            process.stdout.write('\r✓ 생성 완료!     \n\n');
          }
        } catch (e) {
          // JSON 파싱 실패는 무시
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

/**
 * AI 응답에서 순수 DSL만 추출
 */
function cleanDSL(aiResponse) {
  // 코드 블록 제거
  let cleaned = aiResponse.replace(/```[\w]*\n?/g, '').trim();
  
  // DSL 명령어만 추출 (ADD, REPLACE, GROUP로 시작하는 줄)
  const lines = cleaned.split('\n');
  const dslLines = lines.filter(line => {
    const trimmed = line.trim();
    return trimmed && 
           !trimmed.startsWith('//') && 
           !trimmed.startsWith('#') &&
           (trimmed.startsWith('ADD') || 
            trimmed.startsWith('REPLACE') || 
            trimmed.startsWith('GROUP') ||
            trimmed.startsWith('REMOVE') ||
            trimmed.includes('USING') ||
            trimmed.match(/^\s*[;\[\]]/)); // GROUP 블록 구문
  });
  
  return dslLines.join('\n');
}

/**
 * CLI 실행
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
사용법:
  node gen/ai-generator.js "<자연어 요구사항>" [출력파일]

예시:
  node gen/ai-generator.js "쇼핑몰 메인 페이지 만들어줘" scripts/shop.dsl
  node gen/ai-generator.js "관리자 대시보드" scripts/admin.dsl

인터랙티브 모드:
  node gen/ai-generator.js

옵션:
  --help, -h    도움말 표시
  --model       사용할 모델 지정 (기본값: ${MODEL})

주의:
  - Ollama 서버가 실행 중이어야 합니다: ollama serve
  - 모델이 설치되어 있어야 합니다: ollama pull ${MODEL}
`);
    process.exit(0);
  }

  // 인터랙티브 모드
  if (args.length === 0) {
    console.log('📝 자연어 요구사항을 입력하세요 (Ctrl+D로 완료):');
    const stdin = await readStdin();
    const dsl = await generateDSL(stdin);
    console.log('\n생성된 DSL:\n');
    console.log(dsl);
    return;
  }

  const naturalLanguage = args[0];
  const outputFile = args[1] || 'scripts/generated.dsl';

  console.log(`📝 요구사항: ${naturalLanguage}`);
  console.log(`📁 출력 파일: ${outputFile}\n`);

  const dsl = await generateDSL(naturalLanguage);

  if (!dsl || dsl.length < 10) {
    console.error('❌ DSL 생성에 실패했습니다. AI 응답이 비어있습니다.');
    console.error('   자연어 요구사항을 더 구체적으로 작성해보세요.');
    process.exit(1);
  }

  // DSL 파일 저장
  fs.writeFileSync(outputFile, `# 자동 생성된 DSL\n# 요구사항: ${naturalLanguage}\n\n${dsl}\n`, 'utf8');
  
  console.log('✅ DSL 파일이 생성되었습니다!\n');
  console.log('생성된 DSL:\n');
  console.log(dsl);
  console.log(`\n다음 명령어로 적용하세요:`);
  console.log(`  node gen/cli.js --file public/index.html --script ${outputFile}`);
}

/**
 * stdin에서 입력 읽기
 */
function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.on('data', chunk => data += chunk);
    process.stdin.on('end', () => resolve(data.trim()));
  });
}

main().catch(err => {
  console.error('❌ 오류 발생:', err.message);
  process.exit(1);
});

