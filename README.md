# 이찬송 공용 포트폴리오 (VS Code)

특정 회사나 채용 공고에 종속되지 않도록 프로필 문구를 일반화한 포트폴리오입니다. 디자인과 기능은 기존 버전을 유지합니다.

## 폴더 구성

```text
portfolio-vscode/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ data/portfolio.json
└─ assets/
   ├─ images/
   └─ documents/
```

## VS Code에서 실행

1. VS Code에서 portfolio-vscode 폴더 전체를 엽니다.
2. 확장 프로그램 메뉴에서 Live Server를 설치합니다.
3. index.html을 열고 오른쪽 아래 Go Live를 누릅니다.
4. 브라우저에서 Project PDF 링크와 System 탭을 확인합니다.

portfolio.json을 불러오기 때문에 index.html을 파일 탐색기에서 바로 열지 말고 Live Server로 실행하세요.

## 수정할 곳

- 프로필 소개 문구, 상단 포트폴리오 제목, 버튼, 이력 내용: data/portfolio.json
- Project 탭의 제목, 요약, 태그, PDF 연결: data/portfolio.json의 projects
- 프로젝트 PDF 파일: assets/documents/
- 디자인과 모바일 레이아웃: css/style.css
- 탭과 기능, 프로젝트 카드 렌더링: js/main.js

PDF 파일을 바꾸거나 이름을 변경하면 portfolio.json의 해당 프로젝트 file 경로도 함께 수정하세요.

## 유지한 내용과 기능

기존 프로필, 도서관 운영 System 프로젝트, AI Internship 섹션을 유지했습니다. Project 탭에는 전달받은 PDF 3개를 연결했고 System에서는 청년부 회계 시스템만 제거했습니다. 탭 이동, 연락처 패널, 이메일 복사, 이미지 확대 기능도 유지했습니다.

Vercel에 배포할 때는 index.html뿐 아니라 css, js, data, assets 폴더를 모두 함께 올리세요.


