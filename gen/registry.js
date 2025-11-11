// Bootstrap component registry: token -> HTML snippet

/**
 * Spacing 유틸리티 헬퍼
 * Bootstrap spacing 클래스 생성 (m-*, p-*, mt-*, px-* 등)
 */
function getSpacingClasses(props) {
  const classes = [];

  // 전체 margin/padding
  if (props.m) classes.push(`m-${props.m}`);
  if (props.p) classes.push(`p-${props.p}`);

  // Margin 개별 방향
  if (props.mt) classes.push(`mt-${props.mt}`); // top
  if (props.mb) classes.push(`mb-${props.mb}`); // bottom
  if (props.ms) classes.push(`ms-${props.ms}`); // start (left)
  if (props.me) classes.push(`me-${props.me}`); // end (right)
  if (props.mx) classes.push(`mx-${props.mx}`); // horizontal
  if (props.my) classes.push(`my-${props.my}`); // vertical

  // Padding 개별 방향
  if (props.pt) classes.push(`pt-${props.pt}`); // top
  if (props.pb) classes.push(`pb-${props.pb}`); // bottom
  if (props.ps) classes.push(`ps-${props.ps}`); // start (left)
  if (props.pe) classes.push(`pe-${props.pe}`); // end (right)
  if (props.px) classes.push(`px-${props.px}`); // horizontal
  if (props.py) classes.push(`py-${props.py}`); // vertical

  return classes.length > 0 ? ' ' + classes.join(' ') : '';
}

/**
 * 모든 클래스를 조합하는 헬퍼
 * spacing + 커스텀 클래스 통합
 */
function getAllClasses(props, baseClasses = '') {
  const spacingClasses = getSpacingClasses(props);
  const customClasses = props.class ? ' ' + props.class : '';

  return baseClasses + spacingClasses + customClasses;
}

export const Registry = [
  {
    name: 'Container',
    aliases: ['Container', '컨테이너'],
    html: (p) => {
      const allClasses = getAllClasses(p, p.fluid ? 'container-fluid' : 'container');
      return `<div class="${allClasses}">__CHILDREN__</div>`;
    },
  },
  {
    name: 'Navbar',
    aliases: ['Navbar', '네비', '헤더'],
    html: (p) =>
      `
<nav class="navbar navbar-expand-lg bg-body-tertiary mb-4">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">${p.brand ?? 'Brand'}</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"
      aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">${(p.links?.split(',') || []).map((t) => `<li class="nav-item"><a class="nav-link" href="#">${t.trim()}</a></li>`).join('')}</ul>
    </div>
  </div>
</nav>`.trim(),
  },
  {
    name: 'Jumbotron',
    aliases: ['Jumbotron', 'Hero', '히어로'],
    html: (p) =>
      `
<div class="p-5 mb-4 bg-light rounded-3">
  <div class="container-fluid py-5">
    <h1 class="display-5 fw-bold">${p.title ?? ''}</h1>
    <p class="col-md-8 fs-4">${p.subtitle ?? ''}</p>
  </div>
</div>`.trim(),
  },
  {
    name: 'Row',
    aliases: ['Row', 'Grid', '그리드'],
    html: (p) => `<div class="row g-${p.gap ?? 3}">__CHILDREN__</div>`,
  },
  {
    name: 'Col',
    aliases: ['Col', '열'],
    html: (p) => `<div class="col-${p.span ?? 12}">__CHILDREN__</div>`,
  },
  {
    name: 'Card',
    aliases: ['Card', '카드', 'KPI'],
    html: (p) => {
      const allClasses = getAllClasses(p, 'card h-100');
      // modal 속성이 있으면 버튼이 모달을 트리거
      const actionBtn = p.action
        ? p.modal
          ? `<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#${p.modal}">${p.action}</button>`
          : `<a href="#" class="btn btn-primary">${p.action}</a>`
        : '';

      return `
<div class="${allClasses}">
  ${p.img ? `<img src="${p.img}" class="card-img-top" alt="">` : ''}
  <div class="card-body">
    <h5 class="card-title">${p.title ?? ''}</h5>
    <p class="card-text">${p.body ?? ''}</p>
    ${p.icon ? `<i class="bi ${p.icon}"></i>` : ''}
    ${actionBtn}
  </div>
</div>`.trim();
    },
  },
  {
    name: 'Table',
    aliases: ['Table', '테이블', '표'],
    html: (p) => {
      const headers = (p.headers?.split(',') || [])
        .map((h) => `<th scope="col">${h.trim()}</th>`)
        .join('');
      const rs = Number(p.rows ?? 5);
      const body = Array.from({ length: rs })
        .map(
          (_, i) => `
        <tr><th scope="row">${1000 + i}</th><td>홍길동</td><td>₩12,300</td><td><span class="badge text-bg-success">완료</span></td></tr>`
        )
        .join('');
      return `
<table class="table ${p.striped ? 'table-striped' : ''} ${p.hover ? 'table-hover' : ''}">
  <thead><tr>${headers}</tr></thead>
  <tbody>${body}</tbody>
</table>`.trim();
    },
  },
  {
    name: 'Button',
    aliases: ['Button', '버튼'],
    html: (p) => {
      const baseClasses = `btn btn-${p.variant ?? 'primary'}${p.size ? ' btn-' + p.size : ''}`;
      const allClasses = getAllClasses(p, baseClasses);
      return `<button class="${allClasses}">${p.text ?? '확인'}</button>`;
    },
  },
  {
    name: 'Alert',
    aliases: ['Alert', '알림', '경고'],
    html: (p) => {
      const baseClasses = `alert alert-${p.variant ?? 'info'} ${p.dismissible ? 'alert-dismissible fade show' : ''}`;
      const allClasses = getAllClasses(p, baseClasses);
      return `
<div class="${allClasses}" role="alert">
  ${p.title ? `<h4 class="alert-heading">${p.title}</h4>` : ''}
  ${p.text ?? '알림 메시지'}
  ${p.dismissible ? '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>' : ''}
</div>`.trim();
    },
  },
  {
    name: 'Badge',
    aliases: ['Badge', '배지', '뱃지'],
    html: (p) => {
      const baseClasses = `badge text-bg-${p.variant ?? 'primary'} ${p.pill ? 'rounded-pill' : ''}`;
      const allClasses = getAllClasses(p, baseClasses);
      return `<span class="${allClasses}">${p.text ?? 'New'}</span>`;
    },
  },
  {
    name: 'Breadcrumb',
    aliases: ['Breadcrumb', '브레드크럼', '경로'],
    html: (p) => {
      const items = (p.items?.split(',') || ['Home'])
        .map(
          (item, idx, arr) =>
            `<li class="breadcrumb-item ${idx === arr.length - 1 ? 'active' : ''}">
          ${idx === arr.length - 1 ? item.trim() : `<a href="#">${item.trim()}</a>`}
        </li>`
        )
        .join('');
      return `
<nav aria-label="breadcrumb">
  <ol class="breadcrumb">${items}</ol>
</nav>`.trim();
    },
  },
  {
    name: 'Accordion',
    aliases: ['Accordion', '아코디언', '접기'],
    html: (p) => {
      const items = (p.items?.split('|') || ['Item 1:Content 1'])
        .map((item, idx) => {
          const [title, content] = item.split(':').map((s) => s.trim());
          return `
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button ${idx !== 0 ? 'collapsed' : ''}" type="button" 
              data-bs-toggle="collapse" data-bs-target="#collapse${idx}">
              ${title || 'Title'}
            </button>
          </h2>
          <div id="collapse${idx}" class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}" 
            data-bs-parent="#accordion${p.id || 'Example'}">
            <div class="accordion-body">${content || 'Content'}</div>
          </div>
        </div>`;
        })
        .join('');
      return `<div class="accordion" id="accordion${p.id || 'Example'}">${items}</div>`;
    },
  },
  {
    name: 'ListGroup',
    aliases: ['ListGroup', '리스트', '목록'],
    html: (p) => {
      const items = (p.items?.split(',') || ['Item 1', 'Item 2', 'Item 3'])
        .map(
          (item, idx) =>
            `<li class="list-group-item ${idx === 0 && p.active ? 'active' : ''}">${item.trim()}</li>`
        )
        .join('');
      return `<ul class="list-group ${p.flush ? 'list-group-flush' : ''}">${items}</ul>`;
    },
  },
  {
    name: 'Progress',
    aliases: ['Progress', '프로그레스', '진행바'],
    html: (p) =>
      `
<div class="progress" role="progressbar">
  <div class="progress-bar ${p.striped ? 'progress-bar-striped' : ''} ${p.animated ? 'progress-bar-animated' : ''} 
    bg-${p.variant ?? 'primary'}" style="width: ${p.value ?? 50}%">
    ${p.showLabel ? `${p.value ?? 50}%` : ''}
  </div>
</div>`.trim(),
  },
  {
    name: 'Spinner',
    aliases: ['Spinner', '스피너', '로딩'],
    html: (p) =>
      `
<div class="spinner-${p.type ?? 'border'} text-${p.variant ?? 'primary'}" role="status">
  <span class="visually-hidden">Loading...</span>
</div>`.trim(),
  },
  {
    name: 'Form',
    aliases: ['Form', '폼', '입력폼'],
    html: (p) => {
      const fields = (p.fields?.split(',') || ['email', 'password'])
        .map((field) => {
          const f = field.trim().toLowerCase();
          const type = f === 'email' ? 'email' : f === 'password' ? 'password' : 'text';
          const label = f.charAt(0).toUpperCase() + f.slice(1);
          return `
        <div class="mb-3">
          <label for="${f}" class="form-label">${label}</label>
          <input type="${type}" class="form-control" id="${f}" placeholder="${label}">
        </div>`;
        })
        .join('');
      return `
<form>
  ${fields}
  <button type="submit" class="btn btn-${p.submitVariant ?? 'primary'}">${p.submitText ?? '제출'}</button>
</form>`.trim();
    },
  },
  {
    name: 'Pagination',
    aliases: ['Pagination', '페이지네이션', '페이징'],
    html: (p) => {
      const pages = Number(p.pages ?? 5);
      const items = Array.from({ length: pages })
        .map(
          (_, idx) =>
            `<li class="page-item ${idx === 0 ? 'active' : ''}">
          <a class="page-link" href="#">${idx + 1}</a>
        </li>`
        )
        .join('');
      return `
<nav>
  <ul class="pagination ${p.size ? 'pagination-' + p.size : ''}">
    <li class="page-item disabled"><a class="page-link" href="#">Previous</a></li>
    ${items}
    <li class="page-item"><a class="page-link" href="#">Next</a></li>
  </ul>
</nav>`.trim();
    },
  },
  {
    name: 'Modal',
    aliases: ['Modal', '모달', '팝업'],
    html: (p) => {
      // btnText가 없거나 빈 문자열이면 트리거 버튼 생성 안 함 (다른 요소가 트리거)
      const triggerBtn = p.btnText
        ? `<button type="button" class="btn btn-${p.btnVariant ?? 'primary'}" data-bs-toggle="modal" data-bs-target="#${p.id || 'modal'}">
  ${p.btnText}
</button>\n`
        : '';

      return `${triggerBtn}<div class="modal fade" id="${p.id || 'modal'}" tabindex="-1">
  <div class="modal-dialog ${p.size ? 'modal-' + p.size : ''}">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">${p.title ?? '모달 제목'}</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">${p.body ?? '모달 내용'}</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">닫기</button>
        <button type="button" class="btn btn-primary">${p.actionText ?? '저장'}</button>
      </div>
    </div>
  </div>
</div>`.trim();
    },
  },
  {
    name: 'Carousel',
    aliases: ['Carousel', '캐러셀', '슬라이더'],
    html: (p) => {
      const images = (p.images?.split(',') || ['img1.jpg', 'img2.jpg', 'img3.jpg'])
        .map(
          (img, idx) => `
        <div class="carousel-item ${idx === 0 ? 'active' : ''}">
          <img src="${img.trim()}" class="d-block w-100" alt="Slide ${idx + 1}">
          ${p.captions ? `<div class="carousel-caption"><h5>Slide ${idx + 1}</h5></div>` : ''}
        </div>`
        )
        .join('');
      return `
<div id="carousel${p.id || 'Example'}" class="carousel slide" data-bs-ride="${p.autoplay ? 'carousel' : 'false'}">
  <div class="carousel-inner">${images}</div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carousel${p.id || 'Example'}" data-bs-slide="prev">
    <span class="carousel-control-prev-icon"></span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carousel${p.id || 'Example'}" data-bs-slide="next">
    <span class="carousel-control-next-icon"></span>
  </button>
</div>`.trim();
    },
  },
  {
    name: 'Toast',
    aliases: ['Toast', '토스트', '알림팝업'],
    html: (p) =>
      `
<div class="toast-container position-fixed bottom-0 end-0 p-3">
  <div class="toast ${p.show ? 'show' : ''}" role="alert" id="toast${p.id || 'Example'}">
    <div class="toast-header">
      ${p.icon ? `<i class="bi ${p.icon} me-2"></i>` : ''}
      <strong class="me-auto">${p.title ?? '알림'}</strong>
      ${p.time ? `<small>${p.time}</small>` : ''}
      <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
    </div>
    <div class="toast-body">
      ${p.text ?? '메시지'}
    </div>
  </div>
</div>
${
  p.trigger
    ? `
<button type="button" class="btn btn-${p.triggerVariant ?? 'primary'}" onclick="new bootstrap.Toast(document.getElementById('toast${p.id || 'Example'}')).show()">
  ${p.trigger}
</button>`
    : ''
}`.trim(),
  },
  {
    name: 'ButtonGroup',
    aliases: ['ButtonGroup', '버튼그룹', 'BtnGroup'],
    html: (p) => {
      const buttons = (p.buttons?.split(',') || ['버튼1', '버튼2', '버튼3'])
        .map(
          (btn) =>
            `<button type="button" class="btn btn-${p.variant ?? 'primary'}">${btn.trim()}</button>`
        )
        .join('\n  ');
      const allClasses = getAllClasses(p, `btn-group${p.vertical ? '-vertical' : ''}`);
      return `
<div class="${allClasses}" role="group">
  ${buttons}
</div>`.trim();
    },
  },
  {
    name: 'Dropdown',
    aliases: ['Dropdown', '드롭다운', 'Select'],
    html: (p) => {
      const items = (p.items?.split(',') || ['항목1', '항목2', '항목3'])
        .map((item) => `<li><a class="dropdown-item" href="#">${item.trim()}</a></li>`)
        .join('\n    ');
      const allClasses = getAllClasses(p, 'dropdown');
      return `
<div class="${allClasses}">
  <button class="btn btn-${p.variant ?? 'secondary'} dropdown-toggle" type="button" data-bs-toggle="dropdown">
    ${p.text ?? 'Dropdown'}
  </button>
  <ul class="dropdown-menu">
    ${items}
  </ul>
</div>`.trim();
    },
  },
  {
    name: 'NavTabs',
    aliases: ['NavTabs', 'Tabs', '탭'],
    html: (p) => {
      const tabs = (p.tabs?.split(',') || ['Tab 1', 'Tab 2', 'Tab 3'])
        .map(
          (tab, idx) => `
    <li class="nav-item">
      <a class="nav-link ${idx === 0 ? 'active' : ''}" href="#tab${idx + 1}">${tab.trim()}</a>
    </li>`
        )
        .join('');
      const allClasses = getAllClasses(p, `nav nav-${p.style ?? 'tabs'}`);
      return `
<ul class="${allClasses}">
  ${tabs}
</ul>`.trim();
    },
  },
  {
    name: 'Offcanvas',
    aliases: ['Offcanvas', '오프캔버스', '사이드패널'],
    html: (p) => {
      const allClasses = getAllClasses(p, `offcanvas offcanvas-${p.placement ?? 'start'}`);
      return `
<button class="btn btn-${p.btnVariant ?? 'primary'}" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvas${p.id || 'Example'}">
  ${p.btnText ?? 'Open'}
</button>
<div class="${allClasses}" tabindex="-1" id="offcanvas${p.id || 'Example'}">
  <div class="offcanvas-header">
    <h5 class="offcanvas-title">${p.title ?? '제목'}</h5>
    <button type="button" class="btn-close" data-bs-dismiss="offcanvas"></button>
  </div>
  <div class="offcanvas-body">
    ${p.body ?? '내용'}
  </div>
</div>`.trim();
    },
  },
  {
    name: 'Collapse',
    aliases: ['Collapse', '접기', '펼치기'],
    html: (p) => {
      const allClasses = getAllClasses(p, 'collapse');
      return `
<button class="btn btn-${p.btnVariant ?? 'primary'}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${p.id || 'Example'}">
  ${p.btnText ?? 'Toggle'}
</button>
<div class="${allClasses}" id="collapse${p.id || 'Example'}">
  <div class="card card-body">
    ${p.text ?? '접을 수 있는 내용'}
  </div>
</div>`.trim();
    },
  },
  {
    name: 'Placeholder',
    aliases: ['Placeholder', '플레이스홀더', '스켈레톤'],
    html: (p) => {
      const allClasses = getAllClasses(p, 'placeholder');
      return `
<div class="card">
  <div class="card-body">
    <h5 class="card-title placeholder-glow">
      <span class="${allClasses} col-6"></span>
    </h5>
    <p class="card-text placeholder-glow">
      <span class="${allClasses} col-7"></span>
      <span class="${allClasses} col-4"></span>
      <span class="${allClasses} col-4"></span>
      <span class="${allClasses} col-6"></span>
    </p>
  </div>
</div>`.trim();
    },
  },
  {
    name: 'Tooltip',
    aliases: ['Tooltip', '툴팁', '힌트'],
    html: (p) => {
      const allClasses = getAllClasses(p, `btn btn-${p.variant ?? 'secondary'}`);
      return `<button type="button" class="${allClasses}" data-bs-toggle="tooltip" data-bs-placement="${p.placement ?? 'top'}" title="${p.title ?? '툴팁 내용'}">${p.text ?? 'Hover me'}</button>`.trim();
    },
  },
  {
    name: 'Popover',
    aliases: ['Popover', '팝오버'],
    html: (p) => {
      const allClasses = getAllClasses(p, `btn btn-${p.variant ?? 'secondary'}`);
      return `<button type="button" class="${allClasses}" data-bs-toggle="popover" data-bs-placement="${p.placement ?? 'top'}" data-bs-title="${p.title ?? '제목'}" data-bs-content="${p.content ?? '팝오버 내용'}">${p.text ?? 'Click me'}</button>`.trim();
    },
  },
  {
    name: 'Scrollspy',
    aliases: ['Scrollspy', '스크롤스파이'],
    html: (p) => {
      const items = (p.items?.split(',') || ['Item 1', 'Item 2', 'Item 3'])
        .map(
          (item, idx) =>
            `<li class="nav-item"><a class="nav-link" href="#section${idx + 1}">${item.trim()}</a></li>`
        )
        .join('\n  ');
      const sections = (p.items?.split(',') || ['Item 1', 'Item 2', 'Item 3'])
        .map(
          (item, idx) => `<div id="section${idx + 1}"><h4>${item.trim()}</h4><p>내용...</p></div>`
        )
        .join('\n  ');
      return `
<nav id="navbar-scrollspy" class="navbar bg-light">
  <ul class="nav nav-pills">
    ${items}
  </ul>
</nav>
<div data-bs-spy="scroll" data-bs-target="#navbar-scrollspy" class="scrollspy-example">
  ${sections}
</div>`.trim();
    },
  },
];
