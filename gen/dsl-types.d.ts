/**
 * DSL 속성 타입 정의
 * IDE에서 자동완성을 제공합니다
 */

/**
 * Bootstrap Variant 타입
 */
type Variant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'light'
  | 'dark';

/**
 * Spacing 값 (0-5, auto)
 */
type SpacingValue = '0' | '1' | '2' | '3' | '4' | '5' | 'auto';

/**
 * 기본 컴포넌트 속성
 */
interface BaseProps {
  // Spacing - Margin
  m?: SpacingValue; // 전체 마진
  mt?: SpacingValue; // 상단 마진
  mb?: SpacingValue; // 하단 마진
  ms?: SpacingValue; // 좌측 마진
  me?: SpacingValue; // 우측 마진
  mx?: SpacingValue; // 좌우 마진
  my?: SpacingValue; // 상하 마진

  // Spacing - Padding
  p?: SpacingValue; // 전체 패딩
  pt?: SpacingValue; // 상단 패딩
  pb?: SpacingValue; // 하단 패딩
  ps?: SpacingValue; // 좌측 패딩
  pe?: SpacingValue; // 우측 패딩
  px?: SpacingValue; // 좌우 패딩
  py?: SpacingValue; // 상하 패딩
}

/**
 * Card 컴포넌트 속성
 */
interface CardProps extends BaseProps {
  title?: string;
  body?: string;
  img?: string;
  icon?: string; // Bootstrap Icons (bi-*)
  action?: string;
  modal?: string; // Modal ID
  variant?: Variant;
}

/**
 * Alert 컴포넌트 속성
 */
interface AlertProps extends BaseProps {
  text: string;
  title?: string;
  variant?: Variant;
  dismissible?: boolean;
}

/**
 * Button 컴포넌트 속성
 */
interface ButtonProps extends BaseProps {
  text: string;
  variant?: Variant;
  size?: 'sm' | 'lg';
}

/**
 * Badge 컴포넌트 속성
 */
interface BadgeProps extends BaseProps {
  text: string;
  variant?: Variant;
  pill?: boolean;
}

/**
 * Table 컴포넌트 속성
 */
interface TableProps extends BaseProps {
  headers: string; // 쉼표 구분
  rows?: number;
  striped?: boolean;
  hover?: boolean;
  bordered?: boolean;
}

/**
 * Modal 컴포넌트 속성
 */
interface ModalProps extends BaseProps {
  id: string; // 필수
  title: string;
  body: string;
  btnText?: string;
  actionText?: string;
  size?: 'sm' | 'lg' | 'xl';
}

/**
 * Form 컴포넌트 속성
 */
interface FormProps extends BaseProps {
  fields?: string;
  placeholder?: string;
  submitText?: string;
  submitVariant?: Variant;
}

/**
 * Navbar 컴포넌트 속성
 */
interface NavbarProps extends BaseProps {
  brand: string;
  links?: string; // 쉼표 구분
}

/**
 * Jumbotron 컴포넌트 속성
 */
interface JumbotronProps extends BaseProps {
  title: string;
  subtitle?: string;
}

/**
 * Pagination 컴포넌트 속성
 */
interface PaginationProps extends BaseProps {
  pages: number;
  size?: 'sm' | 'lg';
}

/**
 * Progress 컴포넌트 속성
 */
interface ProgressProps extends BaseProps {
  value: number; // 0-100
  variant?: Variant;
  striped?: boolean;
  animated?: boolean;
  showLabel?: boolean;
}

/**
 * Accordion 컴포넌트 속성
 */
interface AccordionProps extends BaseProps {
  id: string; // 필수
  items: string; // 제목:내용|제목:내용
}

/**
 * Carousel 컴포넌트 속성
 */
interface CarouselProps extends BaseProps {
  id: string; // 필수
  images: string; // 쉼표 구분
  captions?: boolean;
  autoplay?: boolean;
}

/**
 * Toast 컴포넌트 속성
 */
interface ToastProps extends BaseProps {
  id?: string;
  title?: string;
  text: string;
  icon?: string; // Bootstrap Icons (bi-*)
  time?: string;
  trigger?: string;
  triggerVariant?: Variant;
  show?: boolean;
}

// 컴포넌트 타입 맵
interface ComponentPropsMap {
  Card: CardProps;
  Alert: AlertProps;
  Button: ButtonProps;
  Badge: BadgeProps;
  Table: TableProps;
  Modal: ModalProps;
  Form: FormProps;
  Navbar: NavbarProps;
  Jumbotron: JumbotronProps;
  Pagination: PaginationProps;
  Progress: ProgressProps;
  Accordion: AccordionProps;
  Carousel: CarouselProps;
  Toast: ToastProps;
}

export type {
  Variant,
  SpacingValue,
  BaseProps,
  CardProps,
  AlertProps,
  ButtonProps,
  BadgeProps,
  TableProps,
  ModalProps,
  FormProps,
  NavbarProps,
  JumbotronProps,
  PaginationProps,
  ProgressProps,
  AccordionProps,
  CarouselProps,
  ToastProps,
  ComponentPropsMap,
};
