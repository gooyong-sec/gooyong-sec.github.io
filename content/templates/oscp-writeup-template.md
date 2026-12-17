---
title: "[머신 이름] — [HTB Retired | PG Play | PG Practice] 라이트업"
tags:
  - oscp
  - htb
draft: true
---

> [!warning] 템플릿
> 이 파일은 `content/templates/`에 있어 빌드에서 제외됩니다. 새 라이트업을 쓸 때 이 파일을 `content/ko/OSCP/HTB-Retired/` 또는 `content/ko/OSCP/PG/`로 복사한 뒤 draft: true를 지우고 채우세요.

## 개요

- **플랫폼**: HTB Retired / PG Play / PG Practice
- **난이도**: [Easy/Medium/Hard/Insane]
- **OS**: [Linux/Windows]
- **핵심 기법**: [예: Kerberoasting, 파일 업로드 RCE, SUID 바이너리 남용]

## 공격 흐름도

```mermaid
flowchart LR
    Recon["정찰<br/>포트·서비스 스캔"] --> Foothold["초기 진입<br/>(취약점 식별 → 익스플로잇)"]
    Foothold --> PrivEsc["권한상승<br/>(로컬 Enum → 익스플로잇)"]
    PrivEsc --> Root["루트/시스템 권한 획득"]
    Root --> Lessons["교훈 및 방어 포인트"]
```

## 1. 정찰 (Recon)

- [ ] 포트 스캔 결과
- [ ] 서비스별 열거 결과

## 2. 초기 진입 (Foothold)

- [ ] 취약점 식별 근거
- [ ] 익스플로잇 과정

## 3. 권한상승 (Privilege Escalation)

- [ ] 로컬 Enum 결과
- [ ] 권한상승 경로

## 4. 교훈 / 방어 포인트

- [ ] 이 머신에서 배운 핵심 개념
- [ ] 실무 방어 관점 체크리스트

## 참고 자료

- [ ] 관련 블로그 트랙 링크 (`[[...]]`)
