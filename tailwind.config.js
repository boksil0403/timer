export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hot-pink': '#FF69B4', // 핫핑크 본체
        'deep-pink': '#FF1493', // 진한 핑크 (강조)
        'soft-pink': '#FFB6C1', // 연한 핑크 (배경)
        'cream': '#FFF0F5',     // 크림색 (전체 배경)
        'mint-accent': '#98FF98', // 핑크와 어울리는 민트 포인트
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
      }
    },
  },
  plugins: [],
}
