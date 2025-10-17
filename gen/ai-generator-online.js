#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

/**
 * 온라인 AI 서비스 통합
 * 지원: OpenAI GPT-4, Anthropic Claude, Google Gemini
 */

// 설정
const CONFIG = {
  provider: process.env.AI_PROVIDER || 'openai', // openai, claude, gemini
  apiKey: process.env.AI_API_KEY || '',
  model: process.env.AI_MODEL || 'gpt-4o-mini', // 기본값
};

// API 엔드포인트
const ENDPOINTS = {
  openai: 'https://api.openai.com/v1/chat/completions',
  claude: 'https://api.anthropic.com/v1/messages',
  gemini: 'https://generativelanguage.googleapis.com/v1beta/models',
};

/**
 * OpenAI API 호출
 */
async function callOpenAI(prompt, apiKey, model = 'gpt-4o-mini') {
  const response = await fetch(ENDPOINTS.openai, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model,
      messages: [
        {
          role: 'system',
          content: '당신은 Bootstrap DSL 생성 전문가입니다. DSL 코드만 출력하세요.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.2,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `OpenAI API 오류 (${response.status}): ${error.error?.message || '알 수 없는 오류'}`
    );
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

/**
 * Anthropic Claude API 호출
 */
async function callClaude(prompt, apiKey, model = 'claude-3-5-sonnet-20241022') {
  const response = await fetch(ENDPOINTS.claude, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 2000,
      temperature: 0.2,
      system: '당신은 Bootstrap DSL 생성 전문가입니다. DSL 코드만 출력하세요.',
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Claude API 오류 (${response.status}): ${error.error?.message || '알 수 없는 오류'}`
    );
  }

  const data = await response.json();
  return data.content[0].text;
}

/**
 * Google Gemini API 호출
 */
async function callGemini(prompt, apiKey, model = 'gemini-1.5-flash') {
  const url = `${ENDPOINTS.gemini}/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 2000,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Gemini API 오류 (${response.status}): ${error.error?.message || '알 수 없는 오류'}`
    );
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

/**
 * 통합 AI 호출
 */
async function callAI(prompt, provider, apiKey, model) {
  console.log(`🤖 ${provider.toUpperCase()} AI를 사용하여 DSL 생성 중...\n`);

  switch (provider.toLowerCase()) {
  case 'openai':
    return await callOpenAI(prompt, apiKey, model);
  case 'claude':
    return await callClaude(prompt, apiKey, model);
  case 'gemini':
    return await callGemini(prompt, apiKey, model);
  default:
    throw new Error(`지원하지 않는 AI 제공자: ${provider}`);
  }
}

/**
 * DSL 정리 (코드 블록 제거 등)
 */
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

/**
 * 메인 함수
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
🌐 온라인 AI DSL 생성기

사용법:
  AI_PROVIDER=<provider> AI_API_KEY=<key> node gen/ai-generator-online.js "<요구사항>" [출력파일]

지원 AI:
  - openai  : GPT-4, GPT-4o, GPT-4o-mini
  - claude  : Claude 3.5 Sonnet, Claude 3 Opus
  - gemini  : Gemini 1.5 Pro, Gemini 1.5 Flash

예시:

  # OpenAI GPT-4o-mini (빠르고 저렴)
  AI_PROVIDER=openai AI_API_KEY=sk-... AI_MODEL=gpt-4o-mini \\
    node gen/ai-generator-online.js "관리자 대시보드" scripts/admin.dsl

  # Claude 3.5 Sonnet (최고 품질)
  AI_PROVIDER=claude AI_API_KEY=sk-ant-... AI_MODEL=claude-3-5-sonnet-20241022 \\
    node gen/ai-generator-online.js "쇼핑몰 페이지" scripts/shop.dsl

  # Google Gemini Flash (빠름)
  AI_PROVIDER=gemini AI_API_KEY=AIza... AI_MODEL=gemini-1.5-flash \\
    node gen/ai-generator-online.js "로그인 페이지" scripts/login.dsl

환경변수:
  AI_PROVIDER  : openai, claude, gemini (기본값: openai)
  AI_API_KEY   : API 키 (필수)
  AI_MODEL     : 모델명 (선택, 각 제공자별 기본값 있음)

기본 모델:
  OpenAI : gpt-4o-mini (빠르고 저렴, 추천)
  Claude : claude-3-5-sonnet-20241022 (최고 품질)
  Gemini : gemini-1.5-flash (빠르고 무료 티어)

.env 파일 사용:
  echo "AI_PROVIDER=openai" > .env
  echo "AI_API_KEY=sk-your-key" >> .env
  echo "AI_MODEL=gpt-4o-mini" >> .env
  source .env
  node gen/ai-generator-online.js "페이지 설명" scripts/page.dsl
`);
    process.exit(0);
  }

  const naturalLanguage = args[0];
  const outputFile = args[1] || 'scripts/generated.dsl';

  // API 키 확인
  if (!CONFIG.apiKey) {
    console.error('❌ AI API 키가 설정되지 않았습니다.');
    console.error('   환경변수로 설정하세요: AI_API_KEY=your-key');
    console.error(
      '   예시: AI_PROVIDER=openai AI_API_KEY=sk-... node gen/ai-generator-online.js "..."'
    );
    process.exit(1);
  }

  console.log(`📝 요구사항: ${naturalLanguage}`);
  console.log(`🤖 AI 제공자: ${CONFIG.provider.toUpperCase()}`);
  console.log(`🎯 모델: ${CONFIG.model}`);
  console.log(`📁 출력 파일: ${outputFile}\n`);

  // 시스템 프롬프트 로드
  const promptPath = path.resolve('scripts/prompt.txt');
  const systemPrompt = fs.readFileSync(promptPath, 'utf8');

  const fullPrompt = `${systemPrompt}\n\n사용자 요구사항:\n${naturalLanguage}\n\nDSL 출력:`;

  try {
    const startTime = Date.now();
    const aiResponse = await callAI(fullPrompt, CONFIG.provider, CONFIG.apiKey, CONFIG.model);
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

    console.log(`✅ DSL 생성 완료! (${elapsed}초)\n`);

    const dsl = cleanDSL(aiResponse);

    if (!dsl || dsl.length < 10) {
      console.error('❌ DSL 생성에 실패했습니다. AI 응답이 비어있습니다.');
      console.error('   원본 응답:\n', aiResponse.substring(0, 200));
      process.exit(1);
    }

    // DSL 파일 저장
    const header = `# 자동 생성된 DSL (온라인 AI)
# 제공자: ${CONFIG.provider}
# 모델: ${CONFIG.model}
# 요구사항: ${naturalLanguage}
# 생성 시간: ${new Date().toISOString()}

`;
    fs.writeFileSync(outputFile, header + dsl + '\n', 'utf8');

    console.log('생성된 DSL:\n');
    console.log(dsl);
    console.log(`\n📄 파일 저장됨: ${outputFile}`);
    console.log('\n다음 명령어로 적용하세요:');
    console.log(`  node gen/cli.js --file public/index.html --script ${outputFile}`);
  } catch (error) {
    console.error('❌ 오류 발생:', error.message);

    if (error.message.includes('401') || error.message.includes('authentication')) {
      console.error('\n💡 API 키가 올바른지 확인하세요.');
      console.error('   OpenAI: https://platform.openai.com/api-keys');
      console.error('   Claude: https://console.anthropic.com/settings/keys');
      console.error('   Gemini: https://aistudio.google.com/app/apikey');
    } else if (error.message.includes('quota') || error.message.includes('rate')) {
      console.error('\n💡 API 사용량 한도를 확인하세요.');
    }

    process.exit(1);
  }
}

main();
