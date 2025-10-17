# Bootstrap 5.3 컴포넌트 레퍼런스 (오프라인용)

이 문서는 Bootstrap 공식 문서에서 추출한 핵심 정보입니다.
AI가 더 정확한 코드를 생성할 수 있도록 상세한 스펙을 제공합니다.

## Alerts

### 기본 사용법

```html
<div class="alert alert-primary" role="alert">
  A simple primary alert—check it out!
</div>
```

### Variants

- `alert-primary`, `alert-secondary`, `alert-success`, `alert-danger`
- `alert-warning`, `alert-info`, `alert-light`, `alert-dark`

### Dismissible (닫기 버튼)

```html
<div class="alert alert-warning alert-dismissible fade show" role="alert">
  <strong>Holy guacamole!</strong> You should check in on some of those fields
  below.
  <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
</div>
```

### Additional Content

```html
<div class="alert alert-success" role="alert">
  <h4 class="alert-heading">Well done!</h4>
  <p>Content here...</p>
</div>
```

---

## Accordion

### 기본 구조

```html
<div class="accordion" id="accordionExample">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button
        class="accordion-button"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#collapseOne"
      >
        Accordion Item #1
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show">
      <div class="accordion-body">Strong text content...</div>
    </div>
  </div>
</div>
```

### 옵션

- `data-bs-parent="#accordionExample"` - 하나만 열리도록
- `collapse show` - 기본 열림 상태
- `accordion-flush` - 테두리 제거

---

## Badges

### 기본 사용법

```html
<span class="badge text-bg-primary">Primary</span>
<span class="badge text-bg-secondary">Secondary</span>
```

### Pill Badges (둥근 모양)

```html
<span class="badge rounded-pill text-bg-primary">Pills</span>
```

### 크기

배지는 상위 요소 폰트 크기에 맞춰 조정됩니다.

---

## Breadcrumb

### 기본 구조

```html
<nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a></li>
    <li class="breadcrumb-item"><a href="#">Library</a></li>
    <li class="breadcrumb-item active">Data</li>
  </ol>
</nav>
```

### Dividers (구분자)

CSS 변수로 커스터마이즈 가능:

```css
--bs-breadcrumb-divider: '>';
```

---

## Buttons

### Variants

```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-warning">Warning</button>
<button class="btn btn-info">Info</button>
<button class="btn btn-light">Light</button>
<button class="btn btn-dark">Dark</button>
```

### Sizes

```html
<button class="btn btn-primary btn-lg">Large</button>
<button class="btn btn-primary">Default</button>
<button class="btn btn-primary btn-sm">Small</button>
```

### Outline Buttons

```html
<button class="btn btn-outline-primary">Primary</button>
```

---

## Cards

### 기본 구조

```html
<div class="card" style="width: 18rem;">
  <img src="..." class="card-img-top" alt="..." />
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
```

### Header and Footer

```html
<div class="card">
  <div class="card-header">Featured</div>
  <div class="card-body">...</div>
  <div class="card-footer text-muted">2 days ago</div>
</div>
```

### Card Groups (그리드)

```html
<div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col">
    <div class="card h-100">...</div>
  </div>
  <div class="col">
    <div class="card h-100">...</div>
  </div>
</div>
```

---

## Carousel

### 기본 구조

```html
<div id="carouselExample" class="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="..." class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="..." />
    </div>
  </div>
  <button
    class="carousel-control-prev"
    data-bs-target="#carouselExample"
    data-bs-slide="prev"
  >
    <span class="carousel-control-prev-icon"></span>
  </button>
  <button
    class="carousel-control-next"
    data-bs-target="#carouselExample"
    data-bs-slide="next"
  >
    <span class="carousel-control-next-icon"></span>
  </button>
</div>
```

### 옵션

- `data-bs-ride="carousel"` - 자동 재생
- `carousel-fade` - 페이드 효과
- `data-bs-interval="2000"` - 슬라이드 간격 (ms)

### Captions

```html
<div class="carousel-caption d-none d-md-block">
  <h5>Slide label</h5>
  <p>Description</p>
</div>
```

---

## List Group

### 기본 구조

```html
<ul class="list-group">
  <li class="list-group-item">An item</li>
  <li class="list-group-item">A second item</li>
  <li class="list-group-item">A third item</li>
</ul>
```

### Active and Disabled

```html
<li class="list-group-item active">Active item</li>
<li class="list-group-item disabled">Disabled item</li>
```

### Flush (테두리 제거)

```html
<ul class="list-group list-group-flush">
  ...
</ul>
```

### Numbered

```html
<ol class="list-group list-group-numbered">
  <li class="list-group-item">Item</li>
</ol>
```

---

## Modal

### 기본 구조

```html
<!-- Button trigger -->
<button
  type="button"
  class="btn btn-primary"
  data-bs-toggle="modal"
  data-bs-target="#exampleModal"
>
  Launch modal
</button>

<!-- Modal -->
<div class="modal fade" id="exampleModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Modal title</h5>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>
      <div class="modal-body">Content</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
          Close
        </button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
```

### Sizes

```html
<div class="modal-dialog modal-sm">...</div>
<!-- Small -->
<div class="modal-dialog">...</div>
<!-- Default -->
<div class="modal-dialog modal-lg">...</div>
<!-- Large -->
<div class="modal-dialog modal-xl">...</div>
<!-- Extra large -->
```

### Centered

```html
<div class="modal-dialog modal-dialog-centered"></div>
```

---

## Navbar

### 기본 구조

```html
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

### Color Schemes

```html
<nav class="navbar navbar-dark bg-dark">...</nav>
<nav class="navbar navbar-light bg-light">...</nav>
```

### Placement

```html
<nav class="navbar fixed-top">...</nav>
<nav class="navbar fixed-bottom">...</nav>
<nav class="navbar sticky-top">...</nav>
```

---

## Pagination

### 기본 구조

```html
<nav>
  <ul class="pagination">
    <li class="page-item"><a class="page-link" href="#">Previous</a></li>
    <li class="page-item"><a class="page-link" href="#">1</a></li>
    <li class="page-item active"><a class="page-link" href="#">2</a></li>
    <li class="page-item"><a class="page-link" href="#">3</a></li>
    <li class="page-item"><a class="page-link" href="#">Next</a></li>
  </ul>
</nav>
```

### Sizes

```html
<ul class="pagination pagination-sm">
  ...
</ul>
<ul class="pagination pagination-lg">
  ...
</ul>
```

### Disabled and Active

```html
<li class="page-item disabled"><a class="page-link">...</a></li>
<li class="page-item active"><a class="page-link">...</a></li>
```

---

## Progress

### 기본 구조

```html
<div class="progress" role="progressbar">
  <div class="progress-bar" style="width: 25%">25%</div>
</div>
```

### Variants

```html
<div class="progress-bar bg-success" style="width: 25%"></div>
<div class="progress-bar bg-info" style="width: 50%"></div>
<div class="progress-bar bg-warning" style="width: 75%"></div>
<div class="progress-bar bg-danger" style="width: 100%"></div>
```

### Striped

```html
<div class="progress-bar progress-bar-striped" style="width: 75%"></div>
```

### Animated

```html
<div
  class="progress-bar progress-bar-striped progress-bar-animated"
  style="width: 75%"
></div>
```

---

## Spinners

### Border Spinner

```html
<div class="spinner-border" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
```

### Growing Spinner

```html
<div class="spinner-grow" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
```

### Colors

```html
<div class="spinner-border text-primary"></div>
<div class="spinner-border text-secondary"></div>
<div class="spinner-border text-success"></div>
```

### Sizes

```html
<div class="spinner-border spinner-border-sm"></div>
<div class="spinner-grow spinner-grow-sm"></div>
```

---

## Tables

### 기본 구조

```html
<table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">First</th>
      <th scope="col">Last</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>Mark</td>
      <td>Otto</td>
    </tr>
  </tbody>
</table>
```

### Variants

```html
<table class="table table-striped">
  ...
</table>
<!-- 줄무늬 -->
<table class="table table-hover">
  ...
</table>
<!-- 호버 -->
<table class="table table-bordered">
  ...
</table>
<!-- 테두리 -->
<table class="table table-borderless">
  ...
</table>
<!-- 테두리 없음 -->
<table class="table table-sm">
  ...
</table>
<!-- 작은 크기 -->
```

### Responsive

```html
<div class="table-responsive">
  <table class="table">
    ...
  </table>
</div>
```

---

## Forms

### Input

```html
<div class="mb-3">
  <label for="exampleInput" class="form-label">Email address</label>
  <input type="email" class="form-control" id="exampleInput" />
  <div class="form-text">Help text.</div>
</div>
```

### Select

```html
<select class="form-select">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
</select>
```

### Checkbox and Radio

```html
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="check1" />
  <label class="form-check-label" for="check1">Check me out</label>
</div>

<div class="form-check">
  <input class="form-check-input" type="radio" name="radio" id="radio1" />
  <label class="form-check-label" for="radio1">Option 1</label>
</div>
```

### Validation

```html
<input type="text" class="form-control is-valid" />
<input type="text" class="form-control is-invalid" />
<div class="valid-feedback">Looks good!</div>
<div class="invalid-feedback">Please provide a value.</div>
```

---

## Grid System

### 기본 구조

```html
<div class="container">
  <div class="row">
    <div class="col">Column</div>
    <div class="col">Column</div>
    <div class="col">Column</div>
  </div>
</div>
```

### Responsive Columns

```html
<div class="col-12 col-md-6 col-lg-4">
  <!-- 모바일: 전체, 태블릿: 1/2, 데스크톱: 1/3 -->
</div>
```

### Gaps

```html
<div class="row g-3">
  <!-- gap: 1rem -->
  <div class="row g-4">
    <!-- gap: 1.5rem -->
    <div class="row g-5"><!-- gap: 3rem --></div>
  </div>
</div>
```

---

## Utility Classes

### Spacing

```
m-{0-5}  : margin (0: 0, 1: 0.25rem, 2: 0.5rem, 3: 1rem, 4: 1.5rem, 5: 3rem)
p-{0-5}  : padding
mt, mb, ms, me : top, bottom, start(left), end(right)
mx, my : horizontal, vertical
```

### Display

```
d-none, d-block, d-inline-block, d-flex, d-grid
d-{sm|md|lg|xl|xxl}-{value} : responsive
```

### Colors

```
text-primary, text-secondary, text-success, text-danger, text-warning
bg-primary, bg-secondary, bg-success, bg-danger, bg-warning
```

### Text

```
text-start, text-center, text-end
text-uppercase, text-lowercase, text-capitalize
fw-bold, fw-normal, fw-light
fs-1 to fs-6 : font sizes
```
