import fs from 'node:fs';
import path from 'node:path';
import { parse } from './commands.js';
import { Registry } from './registry.js';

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
    console.log(`✅ 기본 템플릿 생성 완료\n`);
  } else {
    html = fs.readFileSync(targetFile, 'utf8');
  }

  const insert = (slot, frag) => {
    const marker = `<!-- SLOT:${slot} -->`;
    if (!html.includes(marker)) throw new Error('Slot not found: ' + slot);
    html = html.replace(marker, `${marker}\n${frag}`);
  };
  const replace = (slot, frag) => {
    const marker = `<!-- SLOT:${slot} -->`;
    if (!html.includes(marker)) throw new Error('Slot not found: ' + slot);
    const re = new RegExp(`<!-- SLOT:${slot} -->[\s\S]*?(?=<!-- SLOT:|</body>|$)`);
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
      const frag = comp.html(c.props || {});
      insert(c.slot, frag);
    } else if (c.t === 'GROUP') {
      const cols = Number(c.cols);
      const items = c.items.map(it => {
        const comp = find(it.component);
        if (!comp) throw new Error('Unknown component in GROUP: ' + it.component);
        return `<div class="col-${Math.max(1, Math.floor(12/cols))}">` + comp.html(it.props || {}) + `</div>`;
      }).join('\n');
      const row = `<div class="row g-3">\n${items}\n</div>`;
      insert(c.slot, row);
    } else {
      // ignore unknown
    }
  }

  fs.writeFileSync(targetFile, html, 'utf8');
  return html;
}
