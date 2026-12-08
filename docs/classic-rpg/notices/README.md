# Classic RPG 운영 데이터

공지 원본은 notices/feed.json, 설치 가능 버전 원본은 ../updates/latest.json이다. Slime Miner와 별도 경로이며 Classic RPG는 현재 별도 세대 접두어를 사용하지 않는다.

최초 공지는 승인 원고가 없어 빈 목록이다. 테스트 예시·미출시 패치노트는 게시하지 않는다.
공지는 schema_version 1, items 최대100개, 전체256KiB. id 고유·kind notice/patch·published_on 유효한 YYYY-MM-DD·content.ko/en의 title/body 최소 한 언어. patch는 version_code/version_name 필수다.
업데이트는 schema_version 1, latest_version_code/latest_version_name, 전체4KiB다.

운영 절차의 단일 원본은 Classic RPG 저장소의 docs/production/NOTICES_UPDATES_OPERATIONS.md다.
실제 AAB 버전 확인 → 스토어 노트·인게임 패치 초안 → 원고 승인 → 대상 사용자의 Play 설치 가능 확인 → JSON 검증·PR·병합 → Pages 배포 → 익명 HTTPS200·본문·제품 파서 확인 순서다.
latest는 설치 가능 확인 뒤, 패치노트는 원고 승인과 배포 확인 뒤 게시한다. 잘못된 게시는 마지막 정상 JSON으로 PR 복원한다.

공개 URL:
- https://devnest25.github.io/devnest-policies/classic-rpg/notices/feed.json
- https://devnest25.github.io/devnest-policies/classic-rpg/updates/latest.json
