// DSL Parser (multiline GROUP supported)
// Supported:
// REPLACE <Slot> WITH <Component>(k=v,...)
// ADD <Component> TO <Slot> [AS <Id>] WITH k=v, ...
// GROUP <cols> IN <Slot> USING [ <Component> WITH ... ; <Component> WITH ... ]

export function parse(script) {
  const rawLines = script.split(/\r?\n/);
  const lines = [];
  // 주석/공백 제거(단, GROUP 블록은 나중에 합칠 것이므로 여기선 줄만 정리)
  for (const l of rawLines) {
    const t = l.trim();
    if (!t || t.startsWith('#') || t.startsWith('//')) continue;
    lines.push(t);
  }

  const cmds = [];
  for (let i = 0; i < lines.length; i++) {
    let l = lines[i];
    let m;

    // REPLACE <Slot> WITH <Comp>(k=v,...)
    if ((m = l.match(/^REPLACE\s+(\w+)\s+WITH\s+(\w+)\((.*)\)$/i))) {
      cmds.push({ t: 'REPLACE', slot: m[1], component: m[2], props: kvToObj(m[3]) });
      continue;
    }

    // ADD <Comp> TO <Slot> [AS <Id>] WITH ...
    if ((m = l.match(/^ADD\s+(\w+)\s+TO\s+(\w+)(?:\s+AS\s+(\w+))?(?:\s+WITH\s+(.*))?$/i))) {
      cmds.push({ t: 'ADD', component: m[1], slot: m[2], id: m[3], props: kvToObj(m[4] || '') });
      continue;
    }

    // GROUP — 케이스 1) 한 줄: GROUP 2 IN Main USING [ ... ]
    if ((m = l.match(/^GROUP\s+(\d+)\s+IN\s+(\w+)\s+USING\s*\[(.*)\]$/i))) {
      const cols = Number(m[1]);
      const slot = m[2];
      const body = m[3];
      cmds.push({ t: 'GROUP', cols, slot, items: parseGroupItems(body) });
      continue;
    }

    // GROUP — 케이스 2) 멀티라인 시작: GROUP 2 IN Main USING [
    if ((m = l.match(/^GROUP\s+(\d+)\s+IN\s+(\w+)\s+USING\s*\[$/i))) {
      const cols = Number(m[1]);
      const slot = m[2];
      let bodyLines = [];
      let closed = false;

      while (i + 1 < lines.length) {
        const next = lines[++i].trim();
        // 닫힘 대괄호만 있는 줄이면 종료
        if (/^\]$/.test(next)) { closed = true; break; }
        bodyLines.push(next);
        // 혹시 같은 줄 끝에 ] 가 붙은 경우도 허용
        if (/\]\s*$/.test(next)) {
          bodyLines[bodyLines.length - 1] = next.replace(/\]\s*$/, '');
          closed = true;
          break;
        }
      }
      if (!closed) throw new Error('GROUP block not closed with ]');

      const body = bodyLines.join(' ');
      cmds.push({ t: 'GROUP', cols, slot, items: parseGroupItems(body) });
      continue;
    }

    // 모르는 문장
    throw new Error('Unrecognized command: ' + l);
  }

  return cmds;
}

function parseGroupItems(body) {
  // 세미콜론(;) 기준으로 항목 분리
  const parts = body.split(/\s*;\s*/).map(s => s.trim()).filter(Boolean);
  return parts.map((s) => {
    const mm = s.match(/^(\w+)\s+WITH\s+(.*)$/i);
    if (!mm) throw new Error('Invalid GROUP item: ' + s);
    return { component: mm[1], props: kvToObj(mm[2]) };
  });
}

function kvToObj(s) {
  if (!s?.trim()) return {};
  const obj = {};
  for (const part of s.split(/\s*,\s*/)) {
    const [k, raw] = part.split('=').map(x => x?.trim());
    if (!k) continue;
    if (raw == null) { obj[k] = true; continue; }
    if (/^\d+$/.test(raw)) obj[k] = +raw;
    else if (/^(true|false)$/i.test(raw)) obj[k] = raw.toLowerCase() === 'true';
    else if (/^".*"$/.test(raw) || /^'.*'$/.test(raw)) obj[k] = raw.slice(1, -1);
    else if (raw.includes(',')) obj[k] = raw.split(/\s*,\s*/);
    else obj[k] = raw;
  }
  return obj;
}
