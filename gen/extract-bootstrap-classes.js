#!/usr/bin/env node
/**
 * Bootstrap CSS에서 모든 클래스를 추출하여 IntelliSense 설정 생성
 */
import fs from 'node:fs';
import path from 'node:path';

const BOOTSTRAP_CSS = path.resolve('node_modules/bootstrap/dist/css/bootstrap.css');
const OUTPUT_FILE = path.resolve('.vscode/bootstrap-html.json');

/**
 * CSS 파일에서 클래스 추출
 */
function extractClasses(cssContent) {
  const classes = new Set();

  // CSS 선택자에서 클래스 추출 (.class-name)
  const classRegex = /\.([a-z][a-z0-9-]*)/gi;
  let match;

  while ((match = classRegex.exec(cssContent)) !== null) {
    const className = match[1];

    // 특수 클래스 제외
    if (
      !className.includes(':') && // :hover, :focus 등
      !className.includes('[') && // 속성 선택자
      !className.startsWith('-') // CSS 변수
    ) {
      classes.add(className);
    }
  }

  return Array.from(classes).sort();
}

/**
 * 클래스를 카테고리별로 분류
 */
function categorizeClasses(classes) {
  const categories = {
    spacing: [], // m-*, p-* (padding-end는 제외)
    layout: [], // container, row, col-*, d-*, flex-*, etc.
    colors: [], // text-*, bg-*, border-*, link-*
    typography: [], // fs-*, fw-*, lh-*
    components: [], // btn, card, alert, navbar, etc.
    utilities: [], // shadow, opacity, visibility, z-index, sizing, position, etc.
    other: [],
  };

  for (const className of classes) {
    // Spacing (m-*, p-* 단, pe-는 pointer-events이므로 제외)
    if (/^[mp][tblrxy]?-(\d+|auto)$/.test(className) && !className.startsWith('pe-')) {
      categories.spacing.push(className);
    }
    // Layout (display, flex, grid, container, row, col)
    else if (
      /^(container|row|col|d-|flex-|justify-|align-items|align-content|align-self|g-|gx-|gy-|gap-)/.test(
        className
      )
    ) {
      categories.layout.push(className);
    }
    // Colors (text, bg, border, link)
    else if (/^(text-|bg-|border-|link-)/.test(className)) {
      categories.colors.push(className);
    }
    // Typography
    else if (
      /^(fs-|fw-|font-|lh-|text-decoration|text-transform|text-wrap|letter-spacing|line-height)/.test(
        className
      )
    ) {
      categories.typography.push(className);
    }
    // Components
    else if (
      /^(btn|card|alert|navbar|modal|table|form|nav|dropdown|accordion|carousel|toast|badge|breadcrumb|pagination|progress|spinner|list-group)/.test(
        className
      )
    ) {
      categories.components.push(className);
    }
    // Utilities (모든 유틸리티 클래스)
    else if (
      /^(float-|position-|top-|bottom-|start-|end-|translate-|overflow-|visible|invisible|opacity-|shadow|rounded|w-|h-|vw-|vh-|min-|max-|mw-|mh-|pe-|user-select|object-fit|z-|cursor-)/.test(
        className
      )
    ) {
      categories.utilities.push(className);
    } else {
      categories.other.push(className);
    }
  }

  return categories;
}

/**
 * IntelliSense JSON 생성
 */
function generateIntelliSenseConfig(categories) {
  const values = [];

  // Spacing 클래스
  console.log(`📏 Spacing: ${categories.spacing.length}개 클래스`);
  categories.spacing.slice(0, 100).forEach((className) => {
    let description = className;
    if (className.startsWith('m-')) description = `Margin: ${className}`;
    else if (className.startsWith('p-')) description = `Padding: ${className}`;
    else if (className.startsWith('mt-')) description = `Margin Top: ${className}`;
    else if (className.startsWith('mb-')) description = `Margin Bottom: ${className}`;
    else if (className.startsWith('ms-')) description = `Margin Start: ${className}`;
    else if (className.startsWith('me-')) description = `Margin End: ${className}`;
    else if (className.startsWith('mx-')) description = `Margin Horizontal: ${className}`;
    else if (className.startsWith('my-')) description = `Margin Vertical: ${className}`;
    else if (className.startsWith('pt-')) description = `Padding Top: ${className}`;
    else if (className.startsWith('pb-')) description = `Padding Bottom: ${className}`;
    else if (className.startsWith('ps-')) description = `Padding Start: ${className}`;
    else if (className.startsWith('pe-')) description = `Padding End: ${className}`;
    else if (className.startsWith('px-')) description = `Padding Horizontal: ${className}`;
    else if (className.startsWith('py-')) description = `Padding Vertical: ${className}`;

    values.push({ name: className, description });
  });

  // Layout 클래스 (더 많이 포함하도록 확장)
  console.log(`📐 Layout: ${categories.layout.length}개 클래스`);
  categories.layout.forEach((className) => {
    let description = className;
    if (className.startsWith('container')) description = `Container: ${className}`;
    else if (className.startsWith('row')) description = `Grid Row: ${className}`;
    else if (className.startsWith('col')) description = `Grid Column: ${className}`;
    else if (className.startsWith('d-')) description = `Display: ${className}`;
    else if (className.startsWith('flex')) description = `Flexbox: ${className}`;
    else if (className.startsWith('justify')) description = `Justify Content: ${className}`;
    else if (className.startsWith('align')) description = `Align Items: ${className}`;
    else if (className.startsWith('g-') || className.startsWith('gap-'))
      description = `Gap: ${className}`;

    values.push({ name: className, description });
  });

  // Colors 클래스
  console.log(`🎨 Colors: ${categories.colors.length}개 클래스`);
  categories.colors.slice(0, 100).forEach((className) => {
    let description = className;
    if (className.startsWith('text-')) description = `Text Color: ${className}`;
    else if (className.startsWith('bg-')) description = `Background: ${className}`;
    else if (className.startsWith('border-')) description = `Border: ${className}`;

    values.push({ name: className, description });
  });

  // Typography 클래스
  console.log(`📝 Typography: ${categories.typography.length}개 클래스`);
  categories.typography.slice(0, 50).forEach((className) => {
    let description = className;
    if (className.startsWith('fs-')) description = `Font Size: ${className}`;
    else if (className.startsWith('fw-')) description = `Font Weight: ${className}`;
    else if (className.startsWith('lh-')) description = `Line Height: ${className}`;

    values.push({ name: className, description });
  });

  // Components 클래스
  console.log(`🧩 Components: ${categories.components.length}개 클래스`);
  categories.components.slice(0, 200).forEach((className) => {
    values.push({ name: className, description: `Bootstrap Component: ${className}` });
  });

  // Utilities 클래스 (전체 포함)
  console.log(`🛠️  Utilities: ${categories.utilities.length}개 클래스`);
  categories.utilities.forEach((className) => {
    let description = 'Utility: ' + className;

    // 상세 설명 추가
    if (className.startsWith('shadow')) description = `Shadow: ${className}`;
    else if (className.startsWith('opacity-')) description = `Opacity: ${className}`;
    else if (className.startsWith('overflow-')) description = `Overflow: ${className}`;
    else if (className.startsWith('position-')) description = `Position: ${className}`;
    else if (
      className.startsWith('top-') ||
      className.startsWith('bottom-') ||
      className.startsWith('start-') ||
      className.startsWith('end-')
    )
      description = `Position Offset: ${className}`;
    else if (className.startsWith('z-')) description = `Z-index: ${className}`;
    else if (
      className.startsWith('w-') ||
      className.startsWith('h-') ||
      className.startsWith('vw-') ||
      className.startsWith('vh-') ||
      className.startsWith('min-') ||
      className.startsWith('max-') ||
      className.startsWith('mw-') ||
      className.startsWith('mh-')
    )
      description = `Sizing: ${className}`;
    else if (className.startsWith('pe-')) description = `Pointer Events: ${className}`;
    else if (className.startsWith('user-select')) description = `User Select: ${className}`;
    else if (className.startsWith('object-fit')) description = `Object Fit: ${className}`;
    else if (className.startsWith('float-')) description = `Float: ${className}`;
    else if (className.startsWith('rounded')) description = `Border Radius: ${className}`;
    else if (className === 'visible' || className === 'invisible')
      description = `Visibility: ${className}`;

    values.push({ name: className, description });
  });

  return {
    version: 1.1,
    tags: [],
    globalAttributes: [
      {
        name: 'class',
        description: 'Bootstrap 5.3 클래스 (자동 추출됨)',
        values: values,
      },
    ],
  };
}

/**
 * 메인 실행
 */
async function main() {
  console.log('🚀 Bootstrap 클래스 추출 시작...\n');

  // 1. CSS 파일 읽기
  if (!fs.existsSync(BOOTSTRAP_CSS)) {
    console.error('❌ Bootstrap CSS 파일을 찾을 수 없습니다.');
    console.error(`   경로: ${BOOTSTRAP_CSS}`);
    console.error('   npm install을 먼저 실행하세요.');
    process.exit(1);
  }

  console.log(`📄 CSS 파일 읽는 중: ${BOOTSTRAP_CSS.split('/').slice(-3).join('/')}`);
  const cssContent = fs.readFileSync(BOOTSTRAP_CSS, 'utf8');
  console.log(
    `   크기: ${(cssContent.length / 1024).toFixed(1)}KB, ${cssContent.split('\n').length}줄\n`
  );

  // 2. 클래스 추출
  console.log('🔍 클래스 추출 중...');
  const allClasses = extractClasses(cssContent);
  console.log(`✅ 총 ${allClasses.length}개 클래스 발견!\n`);

  // 3. 카테고리 분류
  console.log('📂 카테고리별 분류 중...\n');
  const categories = categorizeClasses(allClasses);

  const totalCategorized = Object.values(categories).reduce((sum, arr) => sum + arr.length, 0);
  console.log(`\n✅ ${totalCategorized}개 클래스 분류 완료\n`);

  // 4. IntelliSense 설정 생성
  console.log('📝 IntelliSense 설정 생성 중...');
  const config = generateIntelliSenseConfig(categories);

  // 5. 파일 저장
  const outputDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(config, null, 2), 'utf8');
  console.log(`\n✅ IntelliSense 설정 저장됨: ${OUTPUT_FILE.split('/').slice(-2).join('/')}`);
  console.log(`   총 ${config.globalAttributes[0].values.length}개 클래스 정의`);

  // 6. 통계 출력
  console.log('\n📊 카테고리별 통계:');
  console.log(`   Spacing:    ${categories.spacing.length}개`);
  console.log(`   Layout:     ${categories.layout.length}개`);
  console.log(`   Colors:     ${categories.colors.length}개`);
  console.log(`   Typography: ${categories.typography.length}개`);
  console.log(`   Components: ${categories.components.length}개`);
  console.log(`   Utilities:  ${categories.utilities.length}개`);
  console.log(`   Other:      ${categories.other.length}개`);
  console.log('   ──────────────────────────');
  console.log(`   Total:      ${allClasses.length}개\n`);

  console.log('🎉 완료!');
  console.log('\n💡 사용 방법:');
  console.log('   1. VS Code/Cursor 재시작');
  console.log('   2. HTML 파일에서 class=" 입력');
  console.log('   3. 자동완성 팝업 확인!');
}

main().catch((err) => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
