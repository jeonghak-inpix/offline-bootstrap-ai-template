#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { applyScript } from './generator.js';
import { parse } from './commands.js';
import { Registry } from './registry.js';

/**
 * 스마트 CLI: 없는 컴포넌트 감지 및 자동 생성 제안
 */

function parseArgs() {
  const args = process.argv.slice(2);
  const out = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--file') out.file = args[++i];
    else if (a === '--script') out.script = args[++i];
    else if (a === '--auto-add') out.autoAdd = true;
  }
  if (!out.file || !out.script) {
    console.error('Usage: node gen/smart-cli.js --file <html> --script <dsl> [--auto-add]');
    process.exit(1);
  }
  return out;
}

/**
 * DSL에서 사용된 컴포넌트 추출
 */
function extractComponents(scriptText) {
  const cmds = parse(scriptText);
  const components = new Set();
  
  for (const cmd of cmds) {
    if (cmd.t === 'ADD' || cmd.t === 'REPLACE') {
      components.add(cmd.component);
    } else if (cmd.t === 'GROUP') {
      for (const item of cmd.items) {
        components.add(item.component);
      }
    }
  }
  
  return Array.from(components);
}

/**
 * registry.js에 없는 컴포넌트 찾기
 */
function findMissingComponents(components) {
  const missing = [];
  
  for (const comp of components) {
    const found = Registry.find(c => 
      [c.name, ...c.aliases].map(x => x.toLowerCase())
        .includes(comp.toLowerCase())
    );
    
    if (!found) {
      missing.push(comp);
    }
  }
  
  return missing;
}

/**
 * 메인 실행
 */
async function main() {
  const { file, script, autoAdd } = parseArgs();
  
  console.log(`📄 파일: ${file}`);
  console.log(`📜 스크립트: ${script}`);
  console.log('');
  
  // DSL 읽기
  const scriptText = fs.readFileSync(path.resolve(script), 'utf8');
  
  // 사용된 컴포넌트 추출
  const components = extractComponents(scriptText);
  console.log(`🔍 사용된 컴포넌트: ${components.join(', ')}\n`);
  
  // 누락된 컴포넌트 확인
  const missing = findMissingComponents(components);
  
  if (missing.length > 0) {
    console.log('⚠️  다음 컴포넌트가 registry.js에 없습니다:\n');
    missing.forEach(comp => console.log(`   - ${comp}`));
    console.log('');
    
    console.log('💡 해결 방법:\n');
    console.log('방법 1: 자동 생성 (AI 사용)');
    for (const comp of missing) {
      console.log(`  node gen/auto-component-generator.js ${comp}`);
    }
    console.log('');
    
    console.log('방법 2: 수동 추가');
    console.log('  nano gen/registry.js');
    console.log('');
    
    console.log('방법 3: 비슷한 컴포넌트로 대체');
    console.log('  DSL 파일을 수정하여 기존 컴포넌트 사용');
    console.log('');
    
    // autoAdd 옵션이 있으면 자동 생성 시도
    if (autoAdd) {
      console.log('🚀 --auto-add 옵션: 자동으로 컴포넌트 생성 시도...\n');
      
      for (const comp of missing) {
        try {
          const { execSync } = await import('child_process');
          execSync(`node gen/auto-component-generator.js ${comp} --auto`, 
            { stdio: 'inherit' });
        } catch (error) {
          console.error(`❌ ${comp} 자동 생성 실패\n`);
        }
      }
      
      console.log('\n컴포넌트 추가 완료! 다시 실행합니다...\n');
      // Registry 다시 로드 필요 (동적 import)
      console.log('수동으로 다시 실행해주세요:');
      console.log(`  node gen/cli.js --file ${file} --script ${script}`);
      return;
    }
    
    process.exit(1);
  }
  
  // 모든 컴포넌트가 있으면 정상 실행
  console.log('✅ 모든 컴포넌트가 registry.js에 정의되어 있습니다.\n');
  console.log('📝 HTML 생성 중...\n');
  
  try {
    applyScript(scriptText, path.resolve(file));
    console.log(`✅ 성공! ${file} 파일이 생성되었습니다.\n`);
    console.log('미리보기: yarn serve');
  } catch (error) {
    console.error('❌ 오류:', error.message);
    process.exit(1);
  }
}

main();

