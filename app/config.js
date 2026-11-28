// CodiBank 설정 파일
// Supabase 대시보드 → Settings → API 에서 "anon public" 키 확인
// URL: https://supabase.com/dashboard/project/drgsayvlpzcacurcczjq/settings/api

window.CODIBANK_CONFIG = {
  backendBase: "https://codibank-api.onrender.com",
  weatherProvider: "OPEN_METEO_DEV",
  kmaServiceKey: "",
  allowOpenMeteoDev: true,
  aiProvider: "REMOTE",
  aiBase: "",

  // ─── 2026-09-08 KST · TJ 지시 ─── 기능 플래그 (테스트 간소화) ────────────
  //  featureRunway : 풋바 '런웨이' 탭 노출 + runway.html 직접 접근 허용 여부
  //    false → 풋바 5탭 (코디핏·트라이온·Ai옷장·코디앨범·MY)
  //             runway.html 직접 URL 접근 시 closet.html 로 리다이렉트
  //    true  → 6탭 원복. runway.html · /api/runway/* · Seedance v21 프롬프트는
  //             삭제하지 않고 그대로 살려두었으므로 즉시 정상 동작합니다.
  //  ※ 이 한 줄만 바꾸면 전 페이지가 동시에 원복됩니다 (HTML 재수정 불필요).
  featureRunway: false,
  // ─────────────────────────────────────────────────────────────────────────

  // ── Supabase 인증 설정 (필수) ────────────────────────────────
  supabaseUrl:     "https://drgsayvlpzcacurcczjq.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyZ3NheXZscHpjYWN1cmNjempxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4MjU4MTMsImV4cCI6MjA4OTQwMTgxM30.4_M245-q2LeFKRf6go587R0U2ocPNa9iSv3qHCQMOPA",  // ← Supabase 대시보드 anon public 키 (eyJhbGci...)
  // ─────────────────────────────────────────────────────────────
};

// ─── 2026-11-29 KST · TJ 지시 ─── 포트원 결제 설정 (회원 플랜 · 이용권 구매) ────────────
//  merchantId : 포트원 콘솔 → 연동 정보 → 식별코드·API Keys → [V1 API] 탭의 '고객사 식별코드' (imp 로 시작)
//               비워 두면 회원 플랜에서 결제 버튼을 눌러도 "결제 설정이 아직 준비되지 않았어요"만 표시됩니다.
//  pg         : 포트원 콘솔 → 채널 관리에서 만든 채널의 PG 값 (예: 'tosspayments', 'html5_inicis')
//  ※ REST API Key / Secret 은 여기에 넣지 않습니다 → Render 환경변수 PORTONE_IMP_KEY / PORTONE_IMP_SECRET
window.PORTONE_CONFIG = {
  merchantId: "imp37450880",          // ← 고객사 식별코드를 따옴표 안에 넣으세요 (예: "imp12345678")
  pg: "tosspayments",      // ← 채널 관리의 PG 값으로 맞추세요
};
// ─────────────────────────────────────────────────────────────────────────
