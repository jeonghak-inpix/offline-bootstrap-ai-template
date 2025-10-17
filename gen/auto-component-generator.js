#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { searchDocs } from './doc-embedder.js';

const OLLAMA_API = 'http://localhost:11434/api/generate';
const MODEL = 'qwen2.5-coder:7b';

/**
 * Bootstrap 문서를 참조하여 새 컴포넌트 코드 생성
 */
async function generateComponentCode(componentName) {
  console.log(`\n🔍 "${componentName}" 컴포넌트를 Bootstrap 문서에서 검색 중...\n`);
  
  try {
    // 1. Bootstrap 문서 검색
    const docs = await searchDocs(componentName, 1);
    
    if (docs.length === 0) {
      console.log(`⚠️  "${componentName}"에 대한 문서를 찾을 수 없습니다.`);
      console.log('   수동으로 추가하거나 다른 이름으로 시도해보세요.\n');
      return null;
    }
    
    console.log(`✅ 문서 발견: ${docs[0].title} (유사도: ${(docs[0].score * 100).toFixed(1)}%)\n`);
    
    // 2. AI에게 registry.js 코드 생성 요청
    console.log('🤖 AI가 컴포넌트 코드를 생성 중...\n');
    
    const prompt = `다음 Bootstrap 공식 문서를 참고하여 registry.js에 추가할 컴포넌트 코드를 생성해줘.

Bootstrap 문서:
${docs[0].content}

요구사항:
1. JavaScript 객체 형식으로 작성 (아래 형식 따름)
2. name, aliases, html 속성 포함
3. html은 함수로 작성: (p) => \`...\`
4. Bootstrap 문서의 모든 주요 옵션/속성 지원
5. 주석이나 설명 없이 순수 코드만 출력

형식 예시:
{
  name: '${componentName}',
  aliases: ['${componentName}', '한글명'],
  html: (p) => \`
<div class="...">
  ...Bootstrap HTML...
</div>\`.trim()
}

위 형식으로 ${componentName} 컴포넌트 코드를 생성해줘:`;

    const response = await fetch(OLLAMA_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        prompt: prompt,
        stream: false,
        options: { temperature: 0.1 }
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API 오류: ${response.status}`);
    }

    const data = await response.json();
    let code = data.response;
    
    // 코드 블록 제거
    code = code.replace(/```[\w]*\n?/g, '').trim();
    
    return code;
    
  } catch (error) {
    if (error.message.includes('인덱스')) {
      console.log('⚠️  문서 인덱스가 없습니다.');
      console.log('   다음 명령어를 먼저 실행하세요: yarn docs:build\n');
    } else if (error.cause?.code === 'ECONNREFUSED') {
      console.log('⚠️  Ollama 서버를 실행해주세요: ollama serve\n');
    } else {
      console.error('❌ 오류:', error.message);
    }
    return null;
  }
}

/**
 * registry.js에 컴포넌트 추가
 */
function addToRegistry(componentCode) {
  const registryPath = path.resolve('gen/registry.js');
  let content = fs.readFileSync(registryPath, 'utf8');
  
  // 마지막 ]; 전에 컴포넌트 추가
  const insertPosition = content.lastIndexOf('];');
  
  const newContent = 
    content.substring(0, insertPosition) +
    '  ' + componentCode + ',\n' +
    content.substring(insertPosition);
  
  fs.writeFileSync(registryPath, newContent, 'utf8');
  console.log('✅ registry.js에 추가되었습니다!\n');
}

/**
 * prompt.txt 업데이트
 */
function updatePrompt(componentName, properties) {
  console.log('💡 scripts/prompt.txt도 업데이트하려면:');
  console.log(`   - ${componentName}: 설명 (${properties})\n`);
}

/**
 * 메인 함수
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help')) {
    console.log(`
🔧 자동 컴포넌트 생성기

사용법:
  node gen/auto-component-generator.js <컴포넌트명> [--auto]

예시:
  # Toast 컴포넌트 추가 (확인 후 추가)
  node gen/auto-component-generator.js Toast

  # 자동으로 추가 (확인 없이)
  node gen/auto-component-generator.js Dropdown --auto

작동 방식:
  1. Bootstrap 문서에서 컴포넌트 검색
  2. AI가 registry.js 코드 생성
  3. 사용자 확인 (--auto가 아니면)
  4. registry.js에 자동 추가
  5. 바로 DSL에서 사용 가능!

준비사항:
  - ollama serve (실행 중)
  - yarn docs:build (문서 인덱스)

예시 컴포넌트:
  Toast, Dropdown, Offcanvas, Collapse, Tabs, Popover, Tooltip
`);
    process.exit(0);
  }

  const componentName = args[0];
  const autoAdd = args.includes('--auto');

  console.log(`\n🚀 "${componentName}" 컴포넌트 자동 생성 시작...\n`);

  // 1. 컴포넌트 코드 생성
  const code = await generateComponentCode(componentName);
  
  if (!code) {
    console.log('❌ 컴포넌트 생성에 실패했습니다.\n');
    process.exit(1);
  }

  // 2. 생성된 코드 표시
  console.log('📝 생성된 컴포넌트 코드:\n');
  console.log('─'.repeat(60));
  console.log(code);
  console.log('─'.repeat(60));
  console.log('');

  // 3. 사용자 확인 (--auto가 아니면)
  if (!autoAdd) {
    console.log('위 코드를 registry.js에 추가하시겠습니까?');
    console.log('추가하려면: node gen/auto-component-generator.js ' + componentName + ' --auto');
    console.log('또는 수동으로 gen/registry.js를 수정하세요.\n');
    return;
  }

  // 4. registry.js에 추가
  try {
    addToRegistry(code);
    console.log(`🎉 ${componentName} 컴포넌트가 추가되었습니다!`);
    console.log('\n이제 DSL에서 사용 가능합니다:');
    console.log(`  ADD ${componentName} TO Main WITH ...`);
    console.log('');
    
    // prompt.txt 업데이트 안내
    updatePrompt(componentName, 'properties');
    
  } catch (error) {
    console.error('❌ registry.js 업데이트 실패:', error.message);
    process.exit(1);
  }
}

main().catch(err => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});

