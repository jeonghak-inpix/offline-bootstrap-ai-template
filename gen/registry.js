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
    html: (p) => `
<div class="card h-100">
  ${p.img ? `<img src="${p.img}" class="card-img-top" alt="">` : ""}
  <div class="card-body">
    <h5 class="card-title">${p.title ?? ''}</h5>
    <p class="card-text">${p.body ?? ''}</p>
    ${p.icon ? `<i class="bi ${p.icon}"></i>` : ""}
    ${p.action ? `<a href="#" class="btn btn-primary">${p.action}</a>` : ""}
  </div>
</div>`.trim()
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
];
