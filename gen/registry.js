// Bootstrap component registry: token -> HTML snippet
export const Registry = [
  {
    name: 'Navbar', aliases: ['Navbar','네비','헤더'],
    html: (p) => `
<nav class="navbar navbar-expand-lg bg-body-tertiary mb-4">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">${p.brand ?? 'Brand'}</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"
      aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">${
  (p.links?.split(',')||[]).map(t=>`<li class="nav-item"><a class="nav-link" href="#">${t.trim()}</a></li>`).join('')
}</ul>
    </div>
  </div>
</nav>`.trim()
  },
  {
    name: 'Jumbotron', aliases: ['Jumbotron','Hero','히어로'],
    html: (p) => `
<div class="p-5 mb-4 bg-light rounded-3">
  <div class="container-fluid py-5">
    <h1 class="display-5 fw-bold">${p.title ?? ''}</h1>
    <p class="col-md-8 fs-4">${p.subtitle ?? ''}</p>
  </div>
</div>`.trim()
  },
  {
    name: 'Row', aliases: ['Row','Grid','그리드'],
    html: (p) => `<div class="row g-${p.gap ?? 3}">__CHILDREN__</div>`
  },
  {
    name: 'Col', aliases: ['Col','열'],
    html: (p) => `<div class="col-${p.span ?? 12}">__CHILDREN__</div>`
  },
  {
    name: 'Card', aliases: ['Card','카드','KPI'],
    html: (p) => {
      // modal 속성이 있으면 버튼이 모달을 트리거
      const actionBtn = p.action 
        ? (p.modal 
          ? `<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#${p.modal}">${p.action}</button>`
          : `<a href="#" class="btn btn-primary">${p.action}</a>`)
        : '';
      
      return `
<div class="card h-100">
  ${p.img ? `<img src="${p.img}" class="card-img-top" alt="">` : ''}
  <div class="card-body">
    <h5 class="card-title">${p.title ?? ''}</h5>
    <p class="card-text">${p.body ?? ''}</p>
    ${p.icon ? `<i class="bi ${p.icon}"></i>` : ''}
    ${actionBtn}
  </div>
</div>`.trim();
    }
  },
  {
    name: 'Table', aliases: ['Table','테이블','표'],
    html: (p) => {
      const headers = (p.headers?.split(',')||[]).map(h=>`<th scope="col">${h.trim()}</th>`).join('');
      const rs = Number(p.rows ?? 5);
      const body = Array.from({length: rs}).map((_,i)=>`
        <tr><th scope="row">${1000+i}</th><td>홍길동</td><td>₩12,300</td><td><span class="badge text-bg-success">완료</span></td></tr>`
      ).join('');
      return `
<table class="table ${p.striped?'table-striped':''} ${p.hover?'table-hover':''}">
  <thead><tr>${headers}</tr></thead>
  <tbody>${body}</tbody>
</table>`.trim();
    }
  },
  {
    name: 'Button', aliases: ['Button','버튼'],
    html: (p) => `<button class="btn btn-${p.variant ?? 'primary'} ${p.size?('btn-'+p.size):''}">${p.text ?? '확인'}</button>`
  },
  {
    name: 'Alert', aliases: ['Alert','알림','경고'],
    html: (p) => `
<div class="alert alert-${p.variant ?? 'info'} ${p.dismissible ? 'alert-dismissible fade show' : ''}" role="alert">
  ${p.title ? `<h4 class="alert-heading">${p.title}</h4>` : ''}
  ${p.text ?? '알림 메시지'}
  ${p.dismissible ? '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>' : ''}
</div>`.trim()
  },
  {
    name: 'Badge', aliases: ['Badge','배지','뱃지'],
    html: (p) => `<span class="badge text-bg-${p.variant ?? 'primary'} ${p.pill ? 'rounded-pill' : ''}">${p.text ?? 'New'}</span>`
  },
  {
    name: 'Breadcrumb', aliases: ['Breadcrumb','브레드크럼','경로'],
    html: (p) => {
      const items = (p.items?.split(',')||['Home']).map((item, idx, arr) => 
        `<li class="breadcrumb-item ${idx === arr.length-1 ? 'active' : ''}">
          ${idx === arr.length-1 ? item.trim() : `<a href="#">${item.trim()}</a>`}
        </li>`
      ).join('');
      return `
<nav aria-label="breadcrumb">
  <ol class="breadcrumb">${items}</ol>
</nav>`.trim();
    }
  },
  {
    name: 'Accordion', aliases: ['Accordion','아코디언','접기'],
    html: (p) => {
      const items = (p.items?.split('|')||['Item 1:Content 1']).map((item, idx) => {
        const [title, content] = item.split(':').map(s => s.trim());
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
      }).join('');
      return `<div class="accordion" id="accordion${p.id || 'Example'}">${items}</div>`;
    }
  },
  {
    name: 'ListGroup', aliases: ['ListGroup','리스트','목록'],
    html: (p) => {
      const items = (p.items?.split(',')||['Item 1','Item 2','Item 3']).map((item, idx) => 
        `<li class="list-group-item ${idx === 0 && p.active ? 'active' : ''}">${item.trim()}</li>`
      ).join('');
      return `<ul class="list-group ${p.flush ? 'list-group-flush' : ''}">${items}</ul>`;
    }
  },
  {
    name: 'Progress', aliases: ['Progress','프로그레스','진행바'],
    html: (p) => `
<div class="progress" role="progressbar">
  <div class="progress-bar ${p.striped ? 'progress-bar-striped' : ''} ${p.animated ? 'progress-bar-animated' : ''} 
    bg-${p.variant ?? 'primary'}" style="width: ${p.value ?? 50}%">
    ${p.showLabel ? `${p.value ?? 50}%` : ''}
  </div>
</div>`.trim()
  },
  {
    name: 'Spinner', aliases: ['Spinner','스피너','로딩'],
    html: (p) => `
<div class="spinner-${p.type ?? 'border'} text-${p.variant ?? 'primary'}" role="status">
  <span class="visually-hidden">Loading...</span>
</div>`.trim()
  },
  {
    name: 'Form', aliases: ['Form','폼','입력폼'],
    html: (p) => {
      const fields = (p.fields?.split(',')||['email','password']).map(field => {
        const f = field.trim().toLowerCase();
        const type = f === 'email' ? 'email' : f === 'password' ? 'password' : 'text';
        const label = f.charAt(0).toUpperCase() + f.slice(1);
        return `
        <div class="mb-3">
          <label for="${f}" class="form-label">${label}</label>
          <input type="${type}" class="form-control" id="${f}" placeholder="${label}">
        </div>`;
      }).join('');
      return `
<form>
  ${fields}
  <button type="submit" class="btn btn-${p.submitVariant ?? 'primary'}">${p.submitText ?? '제출'}</button>
</form>`.trim();
    }
  },
  {
    name: 'Pagination', aliases: ['Pagination','페이지네이션','페이징'],
    html: (p) => {
      const pages = Number(p.pages ?? 5);
      const items = Array.from({length: pages}).map((_, idx) => 
        `<li class="page-item ${idx === 0 ? 'active' : ''}">
          <a class="page-link" href="#">${idx + 1}</a>
        </li>`
      ).join('');
      return `
<nav>
  <ul class="pagination ${p.size ? 'pagination-'+p.size : ''}">
    <li class="page-item disabled"><a class="page-link" href="#">Previous</a></li>
    ${items}
    <li class="page-item"><a class="page-link" href="#">Next</a></li>
  </ul>
</nav>`.trim();
    }
  },
  {
    name: 'Modal', aliases: ['Modal','모달','팝업'],
    html: (p) => {
      // btnText가 없거나 빈 문자열이면 트리거 버튼 생성 안 함 (다른 요소가 트리거)
      const triggerBtn = p.btnText 
        ? `<button type="button" class="btn btn-${p.btnVariant ?? 'primary'}" data-bs-toggle="modal" data-bs-target="#${p.id || 'modal'}">
  ${p.btnText}
</button>\n`
        : '';
      
      return `${triggerBtn}<div class="modal fade" id="${p.id || 'modal'}" tabindex="-1">
  <div class="modal-dialog ${p.size ? 'modal-'+p.size : ''}">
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
    }
  },
  {
    name: 'Carousel', aliases: ['Carousel','캐러셀','슬라이더'],
    html: (p) => {
      const images = (p.images?.split(',')||['img1.jpg','img2.jpg','img3.jpg']).map((img, idx) => `
        <div class="carousel-item ${idx === 0 ? 'active' : ''}">
          <img src="${img.trim()}" class="d-block w-100" alt="Slide ${idx + 1}">
          ${p.captions ? `<div class="carousel-caption"><h5>Slide ${idx + 1}</h5></div>` : ''}
        </div>`
      ).join('');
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
    }
  },
  {
    name: 'Toast', aliases: ['Toast','토스트','알림팝업'],
    html: (p) => `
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
${p.trigger ? `
<button type="button" class="btn btn-${p.triggerVariant ?? 'primary'}" onclick="new bootstrap.Toast(document.getElementById('toast${p.id || 'Example'}')).show()">
  ${p.trigger}
</button>` : ''}`.trim()
  },
];
