#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { parse } from './commands.js';
import { Registry } from './registry.js';

const OLLAMA_API = 'http://localhost:11434/api/generate';
const MODEL = 'qwen2.5-coder:7b';

/**
 * 스마트 AI: 자연어 → DSL 생성 + 누락 컴포넌트 자동 처리
 */

async function generateDSL(naturalLanguage) {
  const promptPath = path.resolve('scripts/prompt.txt');
  const systemPrompt = fs.readFileSync(promptPath, 'utf8');
  
  const fullPrompt = `${systemPrompt}\n\n사용자 요구사항:\n${naturalLanguage}\n\nDSL 출력:`;
  
  console.log('🤖 AI가 DSL을 생성 중...\n');
  
  const response = await fetch(OLLAMA_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt: fullPrompt,
      stream: false,
      options: { temperature: 0.2 }
    })
  });

  if (!response.ok) {
    throw new Error(`Ollama API 오류: ${response.status}`);
  }

  const data = await response.json();
  let dsl = data.response.replace(/```[\w]*\n?/g, '').trim();
  
  return dsl;
}

/**
 * DSL에서 누락된 컴포넌트 찾기
 */
function checkMissingComponents(dslText) {
  try {
    const cmds = parse(dslText);
    const missing = [];
    
    for (const cmd of cmds) {
      let compName = null;
      
      if (cmd.t === 'ADD' || cmd.t === 'REPLACE') {
        compName = cmd.component;
      } else if (cmd.t === 'GROUP') {
        for (const item of cmd.items) {
          compName = item.component;
          const found = Registry.find(c => 
            [c.name, ...c.aliases].map(x => x.toLowerCase())
              .includes(compName.toLowerCase())
          );
          if (!found && !missing.includes(compName)) {
            missing.push(compName);
          }
        }
        continue;
      }
      
      if (compName) {
        const found = Registry.find(c => 
          [c.name, ...c.aliases].map(x => x.toLowerCase())
            .includes(compName.toLowerCase())
        );
        if (!found && !missing.includes(compName)) {
          missing.push(compName);
        }
      }
    }
    
    return missing;
  } catch (error) {
    console.error('⚠️  DSL 파싱 오류:', error.message);
    return [];
  }
}

/**
 * 메인 함수
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help')) {
    console.log(`
🧠 스마트 AI DSL 생성기

사용법:
  node gen/ai-smart.js "<자연어 요구사항>" [출력파일]

기능:
  1. 자연어 → DSL 생성
  2. 누락된 컴포넌트 자동 감지
  3. 해결 방법 제안
  4. (선택) 자동 컴포넌트 생성

예시:
  node gen/ai-smart.js "Toast 알림이 있는 페이지" scripts/toast-page.dsl

일반 AI 생성기와의 차이:
  - ai-gen: DSL만 생성
  - ai-smart: DSL 생성 + 누락 컴포넌트 체크 + 해결 제안 ⭐

준비사항:
  ollama serve
`);
    process.exit(0);
  }

  const naturalLanguage = args[0];
  const outputFile = args[1] || 'scripts/generated.dsl';

  console.log(`📝 요구사항: ${naturalLanguage}`);
  console.log(`📁 출력 파일: ${outputFile}\n`);

  try {
    // 1. DSL 생성
    const dsl = await generateDSL(naturalLanguage);
    
    console.log('✅ DSL 생성 완료!\n');
    console.log('생성된 DSL:\n');
    console.log('─'.repeat(60));
    console.log(dsl);
    console.log('─'.repeat(60));
    console.log('');

    // 2. 누락된 컴포넌트 확인
    const missing = checkMissingComponents(dsl);
    
    if (missing.length > 0) {
      console.log('\n⚠️  다음 컴포넌트가 registry.js에 없습니다:\n');
      missing.forEach(comp => console.log(`   ❌ ${comp}`));
      console.log('');
      
      console.log('💡 해결 방법:\n');
      console.log('1️⃣ 자동 생성 (추천):');
      for (const comp of missing) {
        console.log(`   node gen/auto-component-generator.js ${comp} --auto`);
      }
      console.log('');
      
      console.log('2️⃣ 수동 추가:');
      console.log('   nano gen/registry.js');
      console.log('');
      
      console.log('3️⃣ DSL 수정 (기존 컴포넌트로 대체):');
      console.log(`   nano ${outputFile}`);
      console.log('');
      
      console.log(`⚠️  ${outputFile} 파일은 저장되었지만 HTML 생성은 건너뜁니다.`);
      console.log('   컴포넌트를 추가한 후 다시 실행하세요:\n');
      console.log(`   node gen/cli.js --file public/page.html --script ${outputFile}`);
      
      // DSL만 저장
      fs.writeFileSync(outputFile, 
        `# 자동 생성된 DSL\n# 요구사항: ${naturalLanguage}\n# ⚠️ 누락 컴포넌트: ${missing.join(', ')}\n\n${dsl}\n`, 
        'utf8');
      
    } else {
      console.log('✅ 모든 컴포넌트가 registry.js에 정의되어 있습니다!\n');
      
      // DSL 저장
      fs.writeFileSync(outputFile, 
        `# 자동 생성된 DSL\n# 요구사항: ${naturalLanguage}\n\n${dsl}\n`, 
        'utf8');
      
      console.log(`📄 ${outputFile} 저장 완료`);
      console.log('\n다음 명령어로 HTML에 적용하세요:');
      console.log(`  node gen/cli.js --file public/page.html --script ${outputFile}`);
    }
    
  } catch (error) {
    if (error.cause?.code === 'ECONNREFUSED') {
      console.error('❌ Ollama 서버를 실행해주세요: ollama serve');
    } else {
      console.error('❌ 오류:', error.message);
    }
    process.exit(1);
  }
}

main();

