import { Platform } from 'react-native';
import { Colors } from '../constants/colors';
import { WEB_FONT_STACK } from '../constants/typography';

/**
 * 웹(react-native-web) 전용 전역 테마 적용기
 *
 * 하는 일
 * 1. Pretendard 웹폰트(CDN)를 <head> 에 1회 로드합니다.
 * 2. 모든 텍스트/입력 요소의 기본 서체를 Pretendard 계열로 바꿉니다.
 *    - RN-web 의 Text 는 <div dir="auto"> 로 렌더링되므로 `html [dir="auto"]` 로
 *      기본 클래스(시스템 폰트)보다 우선순위를 높여 덮어씁니다.
 * 3. 페이지 배경색, 폰트 안티앨리어싱 등 브라우저 기본값을 테마에 맞춥니다.
 *
 * iOS/Android 에서는 아무 동작도 하지 않습니다. (시스템 폰트 사용)
 * 여러 번 호출해도 1회만 적용됩니다.
 */
const STYLE_ID = 'flowre-web-theme';
const PRETENDARD_CSS =
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

export function applyWebTheme(): void {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;

  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = PRETENDARD_CSS;
  document.head.appendChild(font);

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    html, body { background-color: ${Colors.background}; color: ${Colors.textPrimary}; }
    body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
    html [dir="auto"], html input, html textarea, html button { font-family: ${WEB_FONT_STACK}; }
    ::selection { background: ${Colors.primary100}; }
  `;
  document.head.appendChild(style);
}
