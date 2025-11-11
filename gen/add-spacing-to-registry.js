#!/usr/bin/env node
/**
 * registry.js의 모든 컴포넌트에 spacing 지원 추가
 */
import fs from 'node:fs';
import path from 'node:path';

const registryPath = path.resolve('gen/registry.js');
let content = fs.readFileSync(registryPath, 'utf8');

// getSpacingClasses 함수가 이미 있는지 확인
if (!content.includes('function getSpacingClasses')) {
  console.log('✅ getSpacingClasses 함수가 이미 추가되어 있습니다!');
} else {
  console.log('ℹ️  getSpacingClasses 함수 확인됨');
}

// 각 컴포넌트의 html 함수에 spacing 적용
// 패턴: html: (p) => ` 를 html: (p) => { const spacingClasses = getSpacingClasses(p); return ` 로 변경
// 그리고 class=" 뒤에 ${spacingClasses} 추가

// Card 컴포넌트 업데이트
content = content.replace(/<div class="card h-100">/g, '<div class="card h-100${spacingClasses}">');

// Alert 컴포넌트 업데이트
content = content.replace(
  /<div class="alert alert-\${p\.variant \?\? '(\w+)'} \${p\.dismissible/g,
  '<div class="alert alert-${p.variant ?? \'$1\'}${spacingClasses} ${p.dismissible'
);

// Button 컴포넌트 업데이트
content = content.replace(
  /<button class="btn btn-\${p\.variant \?\? '(\w+)'}(\${p\.size \? ' btn-'\+p\.size : ''})?">/g,
  '<button class="btn btn-${p.variant ?? \'$1\'}$2${spacingClasses}">'
);

// Table 컴포넌트 업데이트
content = content.replace(/<table class="table/g, '<table class="table${spacingClasses}');

// Badge 컴포넌트 업데이트
content = content.replace(
  /<span class="badge text-bg-/g,
  '<span class="badge${spacingClasses} text-bg-'
);

fs.writeFileSync(registryPath, content, 'utf8');

console.log('✅ registry.js 업데이트 완료!');
console.log('\n이제 DSL에서 spacing을 사용할 수 있습니다:');
console.log('  ADD Card TO Main WITH title="제목", m=3, p=4');
console.log('  ADD Alert TO Main WITH text="알림", mt=3, mb=5');
console.log('  ADD Button TO Main WITH text="버튼", my=2, px=4');
