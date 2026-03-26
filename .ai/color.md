# Ant Design System – Color

## 1. Base Color Palettes

기본 컬러 팔레트는 전체 디자인 시스템의 기반이 되는 색상 집합입니다.
각 컬러는 1~10 단계의 스케일을 가지며, Light / Dark 테마를 모두 지원합니다.

### Color Categories
- Blue
- Cyan
- Geek Blue
- Gold
- Green
- Lime
- Magenta
- Orange
- Purple
- Red
- Volcano
- Yellow

### Structure
- color/{1~10}
- Light Theme / Dark Theme 대응 값 존재

---

## 2. Neutral Colors

Neutral 컬러는 텍스트, 배경, 아이콘, 보더 등 UI 전반에 사용됩니다.

### 2.1 Text

| Token | Description |
|------|------------|
| colorText | 기본 텍스트 컬러 |
| colorTextSecondary | 보조 텍스트 |
| colorTextTertiary | 설명 텍스트 |
| colorTextQuaternary | 비활성/placeholder |
| colorTextHeading | 헤딩 텍스트 |
| colorTextLabel | 라벨 텍스트 |
| colorTextDescription | 설명 텍스트 |
| colorTextDisabled | 비활성 텍스트 |
| colorTextPlaceholder | placeholder |

---

### 2.2 Icon

| Token | Description |
|------|------------|
| colorIcon | 기본 아이콘 |
| colorIconHover | hover 상태 |

---

### 2.3 Background

| Token | Description |
|------|------------|
| colorBgContainer | 기본 컨테이너 |
| colorBgElevated | 팝업/모달 |
| colorBgLayout | 페이지 배경 |
| colorBgMask | overlay |
| colorBgSpotlight | 강조 배경 |
| colorBgContainerDisabled | 비활성 배경 |
| colorBgTextActive | 텍스트 active |
| colorBgTextHover | 텍스트 hover |
| colorBorderBg | 배경 border |

---

### 2.4 Border

| Token | Description |
|------|------------|
| colorBorder | 기본 border |
| colorBorderSecondary | 보조 border |
| colorSplit | divider |

---

### 2.5 Fill

| Token | Description |
|------|------------|
| colorFill | 기본 fill |
| colorFillSecondary | 2단계 fill |
| colorFillTertiary | 3단계 fill |
| colorFillQuaternary | 가장 약한 fill |
| colorFillContent | 콘텐츠 영역 |
| colorFillContentHover | hover 상태 |
| colorFillAlter | 대체 배경 |

---

## 3. Brand Colors

브랜드 컬러는 상태 표현 및 핵심 인터랙션에 사용됩니다.

---

### 3.1 Primary

- colorPrimaryBg → blue/1
- colorPrimaryBgHover → blue/2
- colorPrimaryBorder → blue/3
- colorPrimaryHover → blue/5
- colorPrimary → blue/6
- colorPrimaryActive → blue/7
- colorPrimaryText → blue/9

---

### 3.2 Success

- colorSuccessBg → green/1
- colorSuccessBorder → green/3
- colorSuccess → green/6
- colorSuccessActive → green/7
- colorSuccessText → green/9

---

### 3.3 Warning

- colorWarningBg → gold/1
- colorWarningBorder → gold/3
- colorWarning → gold/6
- colorWarningActive → gold/7
- colorWarningText → gold/9

---

### 3.4 Info

- colorInfoBg → blue/1
- colorInfoBorder → blue/3
- colorInfo → blue/6
- colorInfoActive → blue/7
- colorInfoText → blue/9

---

### 3.5 Error

- colorErrorBg → #FFF2F0
- colorErrorBorder → #FFCCC7
- colorError → #FF4D4F
- colorErrorActive → #D9363E
- colorErrorText → #FF4D4F

---

### 3.6 Link

- colorLink → blue/6
- colorLinkHover → blue/5
- colorLinkActive → blue/7

---

### 3.7 Control

| Token | Description |
|------|------------|
| controlItemBgActive | active 배경 |
| controlItemBgHover | hover 배경 |
| controlOutline | input outline |
| controlTmpOutline | outline 보조값 |

---

## 4. Usage Guidelines

- Base palette는 확장 가능한 색상 스케일로 사용
- Neutral은 UI 기본 구조 구성에 사용
- Brand colors는 상태 및 인터랙션 강조에 사용
- 동일한 semantic token을 일관되게 사용하는 것이 중요

---

## 5. Notes

- 모든 컬러는 Light / Dark 테마 대응
- Semantic token 기반 설계 (직접 HEX 사용 지양)
