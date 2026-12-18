# Classic RPG 운영 데이터

공지와 패치노트는 공개가 승인된 원고만 저장소 루트의 `source/classic-rpg/notices.json`에 누적한다. 초안과 비공개 정보는 넣지 않는다. 앱 저장소의 `tools/notice_pages.gd`에 이 저장소의 절대 경로를 전달하여 생성하고 `--check`로 검증한다. 자세한 절차는 Classic RPG의 `docs/production/NOTICES_UPDATES_OPERATIONS.md`를 따른다.

- `notices.json`은 공지 전용이며 `patches/<게임 언어>/recent.json`은 최근 패치 최대 10건이다.
- 이전 기록은 같은 언어 폴더의 `<연월>-<SHA-256>.json`에서 읽는다. 게시된 파일은 이전 캐시가 참조하므로 유지한다.
- `feed.json`은 기존 앱용 통합 응답이다. 처음 전환할 때 기존 19건을 유지한다. 이후 공지와 최신 패치를 192KiB, 100건 이내에서 생성한다.
- `../updates/latest.json`은 별도 승인 후 수정한다. 원고 생성으로 자동 갱신하지 않는다.

게시 전 승인과 설치 가능 여부를 확인하고 생성물과 원본을 같은 PR로 검토한다. 병합 및 Pages 배포 후 익명 HTTPS 200, 원문, 제품 파서를 확인한다. 오류 시 직전 정상 원본과 해당 응답을 함께 복원한다.
