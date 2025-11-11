// DSL Parser (multiline GROUP supported)
// Supported:
// REPLACE <Slot> WITH <Component>(k=v,...)
// ADD <Component> TO <Slot> [AS <Id>] [BEFORE|AFTER|INSIDE <Target>] WITH k=v, ...
// GROUP <cols> IN <Slot> USING [ <Component> WITH ... ; <Component> WITH ... ]
// REMOVE <Component|Id> FROM <Slot>
// CLEAR <Slot>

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

    // ADD <Comp> TO <Slot> [AS <Id>] [BEFORE|AFTER|INSIDE <Target>] WITH ...
    if (
      (m = l.match(
        /^ADD\s+(\w+)\s+TO\s+(\w+)(?:\s+AS\s+(\w+))?(?:\s+(BEFORE|AFTER|INSIDE)\s+(\w+))?(?:\s+WITH\s+(.*))?$/i
      ))
    ) {
      cmds.push({
        t: 'ADD',
        component: m[1],
        slot: m[2],
        id: m[3],
        position: m[4]?.toUpperCase(), // BEFORE, AFTER, or INSIDE
        target: m[5], // 기준 컴포넌트/ID
        props: kvToObj(m[6] || ''),
      });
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
        if (/^\]$/.test(next)) {
          closed = true;
          break;
        }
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

    // REMOVE <Component|Id> FROM <Slot>
    if ((m = l.match(/^REMOVE\s+(\w+)\s+FROM\s+(\w+)$/i))) {
      cmds.push({ t: 'REMOVE', target: m[1], slot: m[2] });
      continue;
    }

    // CLEAR <Slot> - 슬롯 전체 비우기
    if ((m = l.match(/^CLEAR\s+(\w+)$/i))) {
      cmds.push({ t: 'CLEAR', slot: m[1] });
      continue;
    }

    // 모르는 문장
    throw new Error('Unrecognized command: ' + l);
  }

  return cmds;
}

function parseGroupItems(body) {
  // 세미콜론(;) 기준으로 항목 분리 (따옴표 안의 세미콜론은 무시)
  const parts = [];
  let current = '';
  let inQuote = false;
  let quoteChar = '';

  for (let i = 0; i < body.length; i++) {
    const char = body[i];

    // eslint-disable-next-line quotes
    if ((char === '"' || char === "'") && (i === 0 || body[i - 1] !== '\\')) {
      if (!inQuote) {
        inQuote = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuote = false;
      }
      current += char;
    } else if (char === ';' && !inQuote) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) parts.push(current.trim());

  return parts.map((s) => {
    // AS 지원: "Card AS id1 WITH ..." 또는 "Card WITH ..." 또는 "Card AS id1"
    const mm = s.match(/^(\w+)(?:\s+AS\s+(\w+))?(?:\s+WITH\s+(.*))?$/i);
    if (!mm) throw new Error('Invalid GROUP item: ' + s);
    return {
      component: mm[1],
      id: mm[2], // AS로 지정된 ID
      props: kvToObj(mm[3] || ''),
    };
  });
}

function kvToObj(s) {
  if (!s?.trim()) return {};
  const obj = {};

  // 따옴표 안의 쉼표를 고려한 스마트 분할
  const parts = [];
  let current = '';
  let inQuote = false;
  let quoteChar = '';

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    // eslint-disable-next-line quotes
    if ((char === '"' || char === "'") && (i === 0 || s[i - 1] !== '\\')) {
      if (!inQuote) {
        inQuote = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuote = false;
      }
      current += char;
    } else if (char === ',' && !inQuote) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) parts.push(current.trim());

  // 각 part를 key=value로 파싱
  for (const part of parts) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) {
      // key만 있음 (boolean true)
      obj[part.trim()] = true;
      continue;
    }

    const k = part.substring(0, eqIdx).trim();
    const raw = part.substring(eqIdx + 1).trim();

    if (!k) continue;
    if (raw == null || raw === '') {
      obj[k] = true;
      continue;
    }
    if (/^\d+$/.test(raw)) obj[k] = +raw;
    else if (/^(true|false)$/i.test(raw)) obj[k] = raw.toLowerCase() === 'true';
    else if (/^".*"$/.test(raw) || /^'.*'$/.test(raw)) obj[k] = raw.slice(1, -1);
    else obj[k] = raw;
  }

  return obj;
}
