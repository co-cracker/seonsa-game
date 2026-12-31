// 홈 화면 앱 설치용. 파일은 따로 저장하지 않고 늘 인터넷에서 새로 받는다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
