#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const OLLAMA_EMBED_API = 'http://localhost:11434/api/embed';  // Ollama v0.3+ API
const EMBED_MODEL = 'nomic-embed-text';  // 오프라인 임베딩 모델

/**
 * Bootstrap 문서를 읽고 청크로 분할
 */
function loadAndChunkDocs() {
  const docsPath = path.resolve('docs/bootstrap-components-reference.md');
  const content = fs.readFileSync(docsPath, 'utf8');
  
  // ## 헤더로 섹션 분할
  const sections = content.split(/^## /gm).filter(Boolean);
  
  const chunks = sections.map(section => {
    const lines = section.split('\n');
    const title = lines[0].trim();
    const body = lines.slice(1).join('\n').trim();
    
    return {
      title,
      content: `## ${title}\n${body}`,
      component: title.toLowerCase().replace(/\s+/g, '-')
    };
  });
  
  return chunks;
}

/**
 * Ollama를 사용해 텍스트 임베딩 생성
 */
async function generateEmbedding(text) {
  const response = await fetch(OLLAMA_EMBED_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: EMBED_MODEL,
      input: text  // Ollama v0.3+에서는 'input' 사용
    })
  });
  
  if (!response.ok) {
    throw new Error(`Embedding API 오류: ${response.status}`);
  }
  
  const data = await response.json();
  
  // Ollama 응답 형식: { embeddings: [[...]] } 또는 { embedding: [...] }
  if (data.embeddings && Array.isArray(data.embeddings)) {
    return data.embeddings[0];  // 첫 번째 임베딩 반환
  } else if (data.embedding) {
    return data.embedding;
  } else {
    throw new Error('임베딩 데이터 형식 오류: ' + JSON.stringify(data).substring(0, 100));
  }
}

/**
 * 코사인 유사도 계산
 */
function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * 문서 임베딩 생성 및 저장
 */
async function buildDocumentIndex() {
  console.log('📚 Bootstrap 문서를 임베딩 중...');
  console.log('💡 이 작업은 최초 1회만 필요합니다 (1-2분 소요)\n');
  
  const chunks = loadAndChunkDocs();
  const index = [];
  
  let processed = 0;
  for (const chunk of chunks) {
    try {
      process.stdout.write(`\r⏳ ${++processed}/${chunks.length} - ${chunk.title}...`);
      const embedding = await generateEmbedding(chunk.content);
      
      index.push({
        title: chunk.title,
        component: chunk.component,
        content: chunk.content,
        embedding
      });
    } catch (error) {
      console.error(`\n❌ ${chunk.title} 임베딩 실패:`, error.message);
    }
  }
  
  process.stdout.write('\r✅ 임베딩 완료!                    \n\n');
  
  // 인덱스 저장
  const indexPath = path.resolve('docs/bootstrap-index.json');
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
  
  console.log(`📄 인덱스 저장됨: ${indexPath}`);
  console.log(`📊 총 ${index.length}개 문서 청크 인덱싱 완료\n`);
  
  return index;
}

/**
 * 쿼리와 관련된 문서 검색
 */
export async function searchDocs(query, topK = 3) {
  const indexPath = path.resolve('docs/bootstrap-index.json');
  
  if (!fs.existsSync(indexPath)) {
    throw new Error('문서 인덱스가 없습니다. 먼저 node gen/doc-embedder.js 를 실행하세요.');
  }
  
  const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  const queryEmbedding = await generateEmbedding(query);
  
  // 유사도 계산
  const scores = index.map(doc => ({
    ...doc,
    score: cosineSimilarity(queryEmbedding, doc.embedding)
  }));
  
  // 상위 K개 반환
  scores.sort((a, b) => b.score - a.score);
  return scores.slice(0, topK).map(doc => ({
    title: doc.title,
    content: doc.content,
    score: doc.score
  }));
}

// CLI 실행
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const command = process.argv[2];
  
  if (command === 'build') {
    buildDocumentIndex().catch(err => {
      console.error('❌ 오류:', err.message);
      if (err.cause?.code === 'ECONNREFUSED') {
        console.error('   Ollama 서버를 실행해주세요: ollama serve');
        console.error(`   임베딩 모델을 다운로드하세요: ollama pull ${EMBED_MODEL}`);
      }
      process.exit(1);
    });
  } else if (command === 'search') {
    const query = process.argv[3] || 'Navbar';
    searchDocs(query, 3).then(results => {
      console.log(`\n🔍 "${query}" 검색 결과:\n`);
      results.forEach((doc, idx) => {
        console.log(`${idx + 1}. ${doc.title} (유사도: ${(doc.score * 100).toFixed(1)}%)`);
        console.log(`${doc.content.substring(0, 200)}...\n`);
      });
    }).catch(err => {
      console.error('❌ 검색 오류:', err.message);
      process.exit(1);
    });
  } else {
    console.log(`
Bootstrap 문서 임베딩 도구

사용법:
  node gen/doc-embedder.js build     # 문서 인덱스 생성 (최초 1회)
  node gen/doc-embedder.js search "query"  # 문서 검색 테스트

준비사항:
  ollama serve
  ollama pull ${EMBED_MODEL}
  
예시:
  node gen/doc-embedder.js build
  node gen/doc-embedder.js search "how to use alerts"
`);
  }
}

