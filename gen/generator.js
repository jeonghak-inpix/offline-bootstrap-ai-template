import fs from 'node:fs';
import path from 'node:path';
import { parse } from './commands.js';
import { Registry } from './registry.js';
import { formatFile } from './format-helper.js';

const find = (token) =>
  Registry.find(c => [c.name, ...c.aliases].map(x=>x.toLowerCase()).includes(String(token).toLowerCase()));

/**
 * 기본 HTML 템플릿 생성
 */
function createDefaultTemplate(filePath) {
  const fileName = path.basename(filePath, '.html');
  const title = fileName.charAt(0).toUpperCase() + fileName.slice(1);
  
  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title} - Bootstrap Template</title>
    <!-- 오프라인 자산(직접 복사 필요) -->
    <link rel="stylesheet" href="/public/vendor/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="/public/vendor/bootstrap-icons/bootstrap-icons.css">
    <style>
      body { padding-bottom: 48px; }
      .container { max-width: 1140px; }
    </style>
  </head>
  <body>
    <!-- SLOT:Navbar -->
    <main class="container py-4">
      <!-- SLOT:Hero -->
      <!-- SLOT:Main -->
    </main>
    <!-- SLOT:Footer -->

    <script defer src="/public/vendor/bootstrap/bootstrap.bundle.min.js"></script>
  </body>
</html>`;
}

export function applyScript(script, targetFile = 'public/index.html') {
  const cmds = parse(script);
  
  // 파일이 없으면 자동 생성
  let html;
  if (!fs.existsSync(targetFile)) {
    console.log(`📄 ${targetFile} 파일이 없습니다. 기본 템플릿을 생성합니다...`);
    
    // 디렉토리가 없으면 생성
    const dir = path.dirname(targetFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`📁 디렉토리 생성: ${dir}`);
    }
    
    html = createDefaultTemplate(targetFile);
    console.log('✅ 기본 템플릿 생성 완료\n');
  } else {
    html = fs.readFileSync(targetFile, 'utf8');
  }

  const insert = (slot, frag, position, target) => {
    const marker = `<!-- SLOT:${slot} -->`;
    if (!html.includes(marker)) throw new Error('Slot not found: ' + slot);
    
    // BEFORE/AFTER 지정되지 않은 경우 기본 동작 (마커 바로 다음에 추가)
    if (!position || !target) {
      html = html.replace(marker, `${marker}\n${frag}`);
      return;
    }
    
    // SLOT 내용 추출
    const slotRe = new RegExp(`<!-- SLOT:${slot} -->([\\s\\S]*?)(?=<!-- SLOT:|</main>|</body>|$)`);
    const slotMatch = html.match(slotRe);
    
    if (!slotMatch) {
      throw new Error(`Slot ${slot} content not found`);
    }
    
    let slotContent = slotMatch[1];
    
    // target을 찾는 패턴 (id 또는 class로)
    const targetPatterns = [
      new RegExp(`(<[^>]*id="${target}"[^>]*>[\\s\\S]*?</[^>]+>)`, 'i'),  // id로 찾기
      new RegExp(`(<[^>]*class="[^"]*${target.toLowerCase()}[^"]*"[^>]*>[\\s\\S]*?</[^>]+>)`, 'i'),  // class로 찾기
    ];
    
    let inserted = false;
    for (const pattern of targetPatterns) {
      if (pattern.test(slotContent)) {
        if (position === 'BEFORE') {
          slotContent = slotContent.replace(pattern, `${frag}\n$1`);
        } else {  // AFTER
          slotContent = slotContent.replace(pattern, `$1\n${frag}`);
        }
        inserted = true;
        break;
      }
    }
    
    if (!inserted) {
      // target을 찾지 못하면 기본 동작
      console.warn(`Warning: Target "${target}" not found, adding to end of ${slot}`);
      slotContent = slotContent + '\n' + frag;
    }
    
    html = html.replace(slotRe, `<!-- SLOT:${slot} -->${slotContent}`);
  };
  const replace = (slot, frag) => {
    const marker = `<!-- SLOT:${slot} -->`;
    if (!html.includes(marker)) throw new Error('Slot not found: ' + slot);
    // 더 정확한 슬롯 범위 매칭 (다음 SLOT 또는 </main>, </body> 전까지)
    const re = new RegExp(`<!-- SLOT:${slot} -->([\\s\\S]*?)(?=<!-- SLOT:|</main>|</body>|$)`);
    html = html.replace(re, `${marker}\n${frag}\n`);
  };

  for (const c of cmds) {
    if (c.t === 'REPLACE') {
      const comp = find(c.component);
      if (!comp) throw new Error('Unknown component: ' + c.component);
      const frag = comp.html(c.props || {});
      replace(c.slot, frag);
    } else if (c.t === 'ADD') {
      const comp = find(c.component);
      if (!comp) throw new Error('Unknown component: ' + c.component);
      let frag = comp.html(c.props || {});
      
      // AS로 ID가 지정된 경우, HTML에 id 속성 추가
      if (c.id) {
        // 첫 번째 HTML 태그에 id 속성 추가
        frag = frag.replace(/^(<[a-z][^>]*)(>)/i, `$1 id="${c.id}"$2`);
      }
      
      insert(c.slot, frag, c.position, c.target);
    } else if (c.t === 'GROUP') {
      const cols = Number(c.cols);
      const items = c.items.map(it => {
        const comp = find(it.component);
        if (!comp) throw new Error('Unknown component in GROUP: ' + it.component);
        return `<div class="col-${Math.max(1, Math.floor(12/cols))}">` + comp.html(it.props || {}) + '</div>';
      }).join('\n');
      const row = `<div class="row g-3">\n${items}\n</div>`;
      insert(c.slot, row);
    } else if (c.t === 'REMOVE') {
      // SLOT 내에서 특정 컴포넌트 제거
      const marker = `<!-- SLOT:${c.slot} -->`;
      if (!html.includes(marker)) throw new Error('Slot not found: ' + c.slot);
      
      // SLOT 내용 추출
      const slotRe = new RegExp(`<!-- SLOT:${c.slot} -->([\\s\\S]*?)(?=<!-- SLOT:|</body>|</main>|$)`);
      const slotMatch = html.match(slotRe);
      
      if (slotMatch) {
        let slotContent = slotMatch[1];
        
        // id="target" 또는 class="target" 패턴으로 제거
        // 또는 컴포넌트 타입으로 첫 번째 항목 제거
        const patterns = [
          new RegExp(`<[^>]*id="${c.target}"[^>]*>[\\s\\S]*?</[^>]+>`, 'i'),  // id로 제거
          new RegExp(`<[^>]*class="[^"]*${c.target.toLowerCase()}[^"]*"[^>]*>[\\s\\S]*?</[^>]+>`, 'i'),  // class로 제거
          new RegExp('<div class="(card|toast-container|modal|accordion|table|alert)[^>]*>[\\s\\S]*?</div>(?:\\s*</div>)?', ''),  // 첫 번째 컴포넌트
        ];
        
        for (const pattern of patterns) {
          if (pattern.test(slotContent)) {
            slotContent = slotContent.replace(pattern, '');
            break;
          }
        }
        
        html = html.replace(slotRe, `<!-- SLOT:${c.slot} -->${slotContent}`);
      }
    } else if (c.t === 'CLEAR') {
      // SLOT 전체 내용 제거
      replace(c.slot, '');
    } else {
      // ignore unknown
    }
  }

  fs.writeFileSync(targetFile, html, 'utf8');
  
  // 자동 포맷팅
  formatFile(targetFile);
  
  return html;
}
