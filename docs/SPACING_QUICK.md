# Spacing 빠른 참조

## ⚡ **1분 만에 spacing 마스터하기**

---

## 📖 **기본 문법**

```dsl
ADD <Component> TO <Slot> WITH title="제목", m=3, p=4
```

---

## 🎨 **Margin (m) / Padding (p)**

### 전체

```dsl
m=3    # margin: 1rem (16px) 전체
p=5    # padding: 3rem (48px) 전체
```

### 방향

| 축   | Margin | Padding | 설명       |
| ---- | ------ | ------- | ---------- |
| 상단 | `mt=3` | `pt=3`  | Top        |
| 하단 | `mb=3` | `pb=3`  | Bottom     |
| 좌   | `ms=3` | `ps=3`  | Start      |
| 우   | `me=3` | `pe=3`  | End        |
| 좌우 | `mx=3` | `px=3`  | Horizontal |
| 상하 | `my=3` | `py=3`  | Vertical   |

---

## 💡 **자주 사용하는 패턴**

```dsl
# 카드 간격
ADD Card TO Main WITH title="카드", mb=4

# 버튼 사이 간격
ADD Button TO Main WITH text="버튼1", me=2
ADD Button TO Main WITH text="버튼2"

# 중앙 정렬
ADD Card TO Main WITH title="중앙", mx=auto

# 섹션 구분
ADD Alert TO Main WITH text="섹션", my=5

# 조합
ADD Card TO Main WITH title="조합", mt=3, mb=5, px=4
```

---

## 📊 **값 참고**

| 값  | px   | 사용 예   |
| --- | ---- | --------- |
| 1   | 4px  | 아주 작게 |
| 2   | 8px  | 작게      |
| 3   | 16px | 기본 ⭐   |
| 4   | 24px | 중간      |
| 5   | 48px | 크게      |

---

**상세 가이드**: `docs/SPACING_GUIDE.md`
