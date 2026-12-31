# 코드 작성 규칙

본 문서는 프로젝트의 디렉터리 구조, 네이밍 규칙 및 코드 작성 방식을 정의한다.

모든 신규 코드 작성 및 기존 코드 수정 시 본 문서의 규칙을 준수한다.

# 1. 디렉터리 구조

## 기본 구조

현재 프론트엔드 개발을 기준으로 다음 디렉터리 구조를 사용한다.

```text
/
├── app/
├── components/
│   ├── layout/
│   ├── modal/
│   ├── ui/
│   └── pages/
│       ├── home/
│       └── intro/
├── configs/
├── helpers/
└── types/
```

## 디렉터리별 역할

| 디렉터리           | 역할                                            |
| ------------------ | ----------------------------------------------- |
| /app               | Next.js App Router 기반 라우팅 및 페이지 진입점 |
| /components/layout | Header, Footer, Wrapper 등 공통 레이아웃        |
| /components/modal  | 모달 컴포넌트                                   |
| /components/ui     | Button, Input, Card 등 공통 UI 컴포넌트         |
| /components/pages  | 페이지별 전용 컴포넌트                          |
| /configs           | 페이지 및 도메인별 공통 상수                    |
| /helpers           | 페이지 및 도메인별 공통 함수                    |
| /types             | 공통 Interface 및 Type 정의                     |

## 디렉터리 구성 원칙

- 디렉터리명은 소문자를 사용하며 가급적 단일 단어로 작성한다.
- 페이지별 전용 컴포넌트는 `/components/pages/{페이지명}`에 작성한다.
- 여러 페이지에서 재사용하는 UI 컴포넌트는 `/components/ui`에서 관리한다.
- configs, helpers, types는 페이지 또는 테이블 등 도메인 단위로 분리한다.
- configs, helpers, types의 파일명은 소문자를 사용하며 가급적 단일 단어로 작성한다.
- 불필요한 디렉터리 생성 및 과도한 파일 분리를 지양한다.
- 백엔드 관련 디렉터리 구조는 백엔드 개발 시점에 별도로 정의한다.

# 2. 네이밍 규칙

## 기본 명명 규칙

| 구분            | 명명 규칙                   | 예시             |
| --------------- | --------------------------- | ---------------- |
| 컴포넌트 파일명 | PascalCase                  | UserCard.tsx     |
| 컴포넌트명      | PascalCase                  | UserCard         |
| 디렉터리명      | 소문자                      | components, user |
| 일반 함수명     | camelCase                   | convertUserWithA |
| 일반 변수명     | camelCase                   | userList         |
| Boolean 변수명  | is + PascalCase             | isLoading        |
| Interface명     | PascalCase                  | User             |
| Type명          | PascalCase                  | UserStatus       |
| 공통 상수명     | CF\_ + SCREAMING_SNAKE_CASE | CF_USER_TYPE     |
| 공통 함수명     | HP\_ + SCREAMING_SNAKE_CASE | HP_FORMAT_CRN    |
| configs 파일명  | 소문자                      | user.ts          |
| helpers 파일명  | 소문자                      | user.ts          |
| types 파일명    | 소문자                      | user.ts          |
| DB 테이블명     | snake_case                  | user_profile     |
| DB 컬럼명       | snake_case                  | created_at       |

Next.js에서 정의한 page.tsx, layout.tsx, route.ts, loading.tsx, error.tsx 등의 특수 파일명과 라우팅 디렉터리는 프레임워크 규칙을 우선한다.

## 함수 명명 규칙

- 일반 함수명은 camelCase를 사용한다.
- 함수명은 가급적 동사로 시작한다.
- 함수의 동작과 대상을 명확하게 표현한다.
- helpers에 정의된 공통 함수는 HP\_ 명명 규칙을 적용한다.

```ts
const getUser = () => {}
const convertUserWithA = () => {}
const filterUserList = () => {}
const validateMobileNumber = () => {}
const formatBusinessNumber = () => {}
```

## Boolean 명명 규칙

Boolean 변수 및 직접 정의하는 Boolean 속성은 is를 접두사로 사용한다.

```ts
const isLoading = false
const isOpen = true
const isActive = true
const isValid = false
const isEditable = true
const isDisabled = false
```

외부 라이브러리 및 프레임워크에서 제공하는 속성명은 기존 명칭을 유지한다.

# 3. 변수 작성 규칙

## 기본 원칙

- 변수 선언은 const를 우선한다.
- 재할당이 필요한 경우에만 let을 사용한다.
- var는 사용하지 않는다.
- 변수명만으로 데이터의 의미와 목적을 파악할 수 있도록 작성한다.
- 의미가 불명확한 data, result, temp 등의 변수명은 가급적 사용하지 않는다.

## 도메인 중심의 변수 명명

- 변수명은 해당 데이터의 주요 Interface 또는 도메인명을 기준으로 작성한다.
- 단일 데이터는 도메인명을 그대로 사용한다.
- 목록 데이터는 도메인명 뒤에 List를 붙인다.
- 불필요한 Detail, Data, Info 등의 접미사 사용을 지양한다.
- 동일한 도메인의 데이터를 구분해야 하는 경우에만 상태나 목적을 나타내는 이름을 추가한다.
- 가급적 도메인명을 변수명의 앞부분에 유지한다.

```ts
const user = getUser()
const userList = getUserList()

const quiz = getQuiz()
const quizList = getQuizList()

const business = getBusiness()
const businessList = getBusinessList()
```

지양하는 예시:

```ts
const userData = getUser()
const quizDetail = getQuiz()
const businessInfo = getBusiness()
const quizzes = getQuizList()
```

## 데이터 가공 및 변수 선언

- 기존 변수를 불필요하게 재할당하지 않는다.
- 의미 있는 데이터 가공 단계는 새로운 변수로 선언한다.
- 가공된 변수는 원본 데이터의 도메인명과 가공 목적을 함께 표현한다.
- 복잡한 함수 중첩보다 단계별 변수 선언을 우선한다.
- 데이터의 가공 과정과 각 변수의 의미를 쉽게 추적할 수 있도록 작성한다.
- 단순한 연산까지 불필요하게 변수로 분리하지 않는다.

권장 예시:

```ts
const user = getUser()

const userConvertedWithA = convertUserWithA(user)

const userFormatted = formatUser(userConvertedWithA)
```

```ts
const quizList = getQuizList()

const quizFilteredList = filterQuizList(quizList)

const quizSortedList = sortQuizList(quizFilteredList)
```

지양하는 예시:

```ts
let user = getUser()

user = convertUserWithA(user)
user = formatUser(user)
```

```ts
const result = formatUser(convertUserWithA(getUser()))
```

# 4. 공통 상수 작성 규칙 (configs)

## 역할

configs는 페이지 또는 도메인 단위로 반복해서 사용하는 공통 상수를 관리한다.

## 명명 규칙

- CF\_ 접두사를 사용한다.
- 전체 이름은 SCREAMING_SNAKE_CASE로 작성한다.
- 페이지명 또는 도메인명과 상수의 속성 및 목적을 포함한다.

```text
CF_{페이지 또는 도메인}_{속성 또는 목적}
```

예시:

```ts
CF_PROFILE_TYPE
CF_PROFILE_TYPE_KOR
CF_BUSINESS_FIELDS
CF_BUSINESS_LIST
CF_QUIZ_STATUS
```

## 작성 원칙

- 페이지 또는 도메인 단위로 파일을 구분한다.
- Named Export를 사용한다.
- 여러 곳에서 재사용하거나 공통으로 관리할 필요가 있는 상수를 정의한다.
- 단일 컴포넌트에서만 사용하는 상수는 해당 파일에 선언할 수 있다.
- configs에는 함수 및 비즈니스 로직을 작성하지 않는다.
- 변경되지 않아야 하는 값은 필요한 경우 as const를 사용한다.
- API Key 및 비밀정보를 작성하지 않는다.

작성 예시: `/configs/profile.ts`

```ts
export const CF_PROFILE_TYPE = {
  ADMIN: 'admin',
  USER: 'user',
} as const

export const CF_PROFILE_TYPE_KOR = {
  ADMIN: '관리자',
  USER: '일반 사용자',
} as const
```

작성 예시: `/configs/business.ts`

```ts
export const CF_BUSINESS_FIELDS = ['id', 'name', 'createdAt'] as const

export const CF_BUSINESS_LIST = [
  { id: 1, name: '사업 A' },
  { id: 2, name: '사업 B' },
]
```

# 5. 공통 함수 작성 규칙 (helpers)

## 역할

helpers는 페이지 또는 도메인 단위로 반복해서 사용하는 공통 함수를 관리한다.

## 명명 규칙

- HP\_ 접두사를 사용한다.
- 전체 이름은 SCREAMING_SNAKE_CASE로 작성한다.
- 함수의 동작, 대상 및 목적을 명확하게 표현한다.
- 도메인명과 동사의 순서를 불필요하게 강제하지 않는다.

예시:

```ts
HP_FORMAT_CRN
HP_GET_USER_PROFILE_TO_APP_DOCUMENT_ID
HP_VALIDATE_MOBILE_NUMBER
HP_CONVERT_USER
HP_FILTER_QUIZ_LIST
```

## 작성 원칙

- 페이지 또는 도메인 단위로 파일을 구분한다.
- Named Export를 사용한다.
- Arrow Function으로 작성한다.
- 여러 곳에서 재사용하거나 공통으로 관리할 필요가 있는 함수를 정의한다.
- 단일 컴포넌트에서만 사용하는 함수는 해당 컴포넌트 내부에 작성할 수 있다.
- 단순히 함수의 길이를 줄이기 위한 불필요한 공통 함수 분리를 지양한다.
- 가능한 경우 외부 상태에 의존하지 않는 순수 함수로 작성한다.
- 서버 전용 로직이 클라이언트에서 사용되는 공통 함수에 포함되지 않도록 한다.

작성 예시: `/helpers/format.ts`

```ts
export const HP_FORMAT_CRN = (value: string): string => {
  const valueDigits = value.replace(/\D/g, '')

  return valueDigits.replace(/^(\d{3})(\d{2})(\d{5})$/, '$1-$2-$3')
}
```

# 6. 컴포넌트 작성 규칙

## 기본 원칙

- 컴포넌트명과 파일명은 PascalCase를 사용한다.
- 컴포넌트명과 파일명을 동일하게 작성한다.
- Arrow Function으로 작성한다.
- Default Export를 사용한다.
- 파일당 하나의 주요 컴포넌트를 작성한다.
- 해당 파일에서만 사용하는 작은 보조 컴포넌트는 동일한 파일에 작성할 수 있다.
- 파일이 지나치게 길어지거나 역할이 복잡해지는 경우 별도의 컴포넌트로 분리한다.
- 재사용성, 가독성 및 책임 분리를 기준으로 컴포넌트 분리 여부를 판단한다.

```tsx
const Header = () => {
  return <header>Header</header>
}

export default Header
```

## 페이지 전용 컴포넌트

- `/components/pages/{페이지명}`에 작성한다.
- 페이지명과 컴포넌트의 역할을 명확하게 표현한다.
- 순서 기반 이름보다 역할 기반 이름을 우선한다.
- 순서 기반 이름을 금지하지는 않지만 가급적 지양한다.

권장 예시:

```text
/components/pages/home/HomeHeroSection.tsx
/components/pages/home/HomeBusinessSection.tsx
/components/pages/home/HomeContactSection.tsx
```

지양하는 예시:

```text
/components/pages/home/HomeSection1.tsx
/components/pages/home/HomeSection2.tsx
```

# 7. 함수 및 이벤트 작성 규칙

## 함수 선언 방식

- Arrow Function을 기본으로 사용한다.
- Function Declaration은 가급적 사용하지 않는다.
- 프레임워크 또는 외부 라이브러리에서 특정 선언 방식을 요구하는 경우 예외로 한다.
- 비동기 함수는 async/await 방식을 우선한다.

```ts
const convertUser = (user: User) => {
  return {
    ...user,
    name: user.name.trim(),
  }
}
```

```ts
const getUser = async () => {
  const user = await fetchUser()

  return user
}
```

## 이벤트 핸들러

- 이벤트 처리 함수는 handle을 접두사로 사용한다.
- 이벤트의 종류와 처리 목적을 명확하게 표현한다.
- 직접 정의하는 이벤트 콜백 Props도 handle 접두사를 사용한다.
- React 및 HTML에서 제공하는 기본 이벤트 속성명은 그대로 사용한다.

```tsx
const handleClickSubmit = () => {}

const handleChangeName = () => {}

const handleClickClose = () => {}

const handleSubmitForm = () => {}
```

```tsx
<button onClick={handleClickSubmit}>저장</button>
```

컴포넌트 간 이벤트 전달 예시:

```tsx
const ConfirmButton = ({ handleClickSubmit }: { handleClickSubmit: () => void }) => {
  return <button onClick={handleClickSubmit}>확인</button>
}

export default ConfirmButton
```

# 8. Interface 및 Type 작성 규칙

## 기본 원칙

- 객체 데이터 구조는 Interface 사용을 우선한다.
- Union Type, Mapped Type 등 Interface로 표현하기 어려운 경우 Type을 사용한다.
- Interface명과 Type명은 PascalCase를 사용한다.
- 여러 곳에서 재사용하는 Interface 및 Type은 `/types`에서 관리한다.
- 공통 Interface 및 Type은 페이지 또는 도메인 단위로 파일을 구분한다.
- Named Export를 사용한다.
- 불필요한 Interface 및 Type 생성을 지양한다.
- Interface명에 불필요한 I 접두사를 사용하지 않는다.

작성 예시: `/types/user.ts`

```ts
export interface User {
  id: string
  name: string
  isActive: boolean
}
```

```ts
export type UserStatus = 'active' | 'inactive'
```

## 컴포넌트 Props 작성 규칙

- 해당 컴포넌트에서만 사용하는 간단한 Props는 인라인 타입으로 작성한다.
- 모든 컴포넌트에 별도의 Props Interface를 생성하지 않는다.
- Props 구조가 복잡하거나 동일한 타입을 반복해서 사용하는 경우 별도의 Interface를 정의한다.
- 단일 파일에서만 반복 사용하는 Interface는 해당 파일에 정의할 수 있다.
- 여러 파일에서 재사용하는 Interface는 `/types`에서 관리한다.

권장 예시:

```tsx
const UserCard = ({ name, age, isActive }: { name: string; age: number; isActive: boolean }) => {
  return (
    <div>
      {name} / {age} / {isActive ? '활성' : '비활성'}
    </div>
  )
}

export default UserCard
```

공통 Interface를 사용하는 예시:

```tsx
import type { User } from '@/types/user'

const UserCard = ({ user }: { user: User }) => {
  return <div>{user.name}</div>
}

export default UserCard
```

## 타입 안정성

- TypeScript의 타입 안정성을 유지한다.
- 불필요한 any 사용을 지양한다.
- 타입을 알 수 없는 외부 데이터는 필요한 경우 unknown을 사용하고 검증한다.
- 타입 단언을 통해 오류를 임의로 우회하지 않는다.
- 타입 추론이 명확한 변수에는 불필요한 타입 선언을 반복하지 않는다.

# 9. Import 및 Export 규칙

## Import 경로

- 프로젝트 내부 모듈은 @/ 기반 절대 경로를 사용한다.
- 동일한 디렉터리 내부의 모듈도 절대 경로 사용을 원칙으로 한다.
- 외부 라이브러리는 해당 패키지의 Import 규칙을 따른다.
- CSS 및 정적 리소스 등 절대 경로를 적용하기 어려운 경우에만 상대 경로를 허용한다.

## Import 순서

다음 순서로 Import를 작성한다.

1. 외부 라이브러리
2. Interface 및 Type
3. 컴포넌트
4. 공통 상수 (configs)
5. 공통 함수 (helpers)

- 각 그룹은 빈 줄로 구분한다.
- 타입 전용 Import는 import type을 사용한다.
- 사용하지 않는 Import는 제거한다.
- CSS 등 별도의 Import가 필요한 경우 관련 실행 순서를 고려하여 배치한다.

```tsx
import { useEffect, useState } from 'react'

import type { User } from '@/types/user'

import Button from '@/components/ui/Button'
import UserCard from '@/components/ui/UserCard'

import { CF_PROFILE_TYPE } from '@/configs/profile'

import { HP_FORMAT_CRN } from '@/helpers/format'
```

## Export 방식

- tsx 파일의 주요 컴포넌트는 Default Export를 사용한다.
- ts 파일은 Named Export를 사용한다.
- Next.js 및 외부 라이브러리에서 요구하는 Export 방식은 해당 규칙을 우선한다.

tsx 파일:

```tsx
const Button = () => {
  return <button />
}

export default Button
```

ts 파일:

```ts
export const CF_USER_TYPE = {}

export const HP_CONVERT_USER = () => {}

export interface User {
  id: string
}
```

# 10. 컴포넌트 내부 코드 구성 순서

컴포넌트 내부 코드는 가급적 다음 순서로 작성한다.

1. 상태 및 주요 Hook 선언
2. 일반 변수 및 파생 변수 선언
3. 일반 함수 선언
4. 이벤트 핸들러 선언
5. useEffect 등 부수 효과 처리
6. 조건부 렌더링 및 Early Return
7. JSX 반환

- 관련된 변수와 함수는 가급적 인접하게 배치한다.
- React의 Hook 호출 규칙을 반드시 준수한다.
- Hook은 조건문, 반복문 또는 조건부 반환 이후에 호출하지 않는다.
- 코드의 의존성과 실행 순서에 따라 필요한 경우 작성 순서를 조정할 수 있다.
- 불필요한 useEffect 및 상태 선언을 지양한다.

```tsx
const Example = () => {
  const [isOpen, setIsOpen] = useState(false)

  const title = isOpen ? '열림' : '닫힘'

  const convertTitle = (value: string) => {
    return value.trim()
  }

  const handleClickToggle = () => {
    setIsOpen((prev) => !prev)
  }

  useEffect(() => {
    document.title = title
  }, [title])

  return <button onClick={handleClickToggle}>{convertTitle(title)}</button>
}

export default Example
```

# 11. Server Component 및 Client Component

- 기본적으로 Server Component를 사용한다.
- 상태 관리, 이벤트 처리, 브라우저 API 등 클라이언트 기능이 필요한 경우 Client Component를 사용한다.
- 불필요한 'use client' 선언을 지양한다.
- Client Component의 범위는 필요한 수준으로 제한한다.
- 서버에서 처리할 수 있는 로직을 불필요하게 클라이언트로 이전하지 않는다.
- 서버 전용 코드 및 민감정보가 클라이언트 코드에 포함되지 않도록 한다.
- Server Component와 Client Component 간 전달하는 데이터는 직렬화 가능한 형태로 구성한다.

# 12. 데이터베이스 및 데이터 변환 규칙

## 데이터베이스 네이밍

- DB 테이블명은 snake_case를 사용한다.
- DB 컬럼명은 snake_case를 사용한다.
- DB에서 제공하는 원본 데이터 구조는 데이터베이스의 명명 규칙을 유지한다.

```ts
interface QuizRow {
  quiz_id: number
  quiz_title: string
  created_at: string
}
```

## 프론트엔드 데이터 구조

- 프론트엔드에서 사용하는 데이터 구조는 camelCase를 사용한다.
- 프론트엔드 데이터 구조는 DB 테이블 구조에 직접 의존하지 않도록 한다.
- 프론트엔드에 필요한 데이터만 전달한다.
- 단일 데이터 및 목록 변수는 해당 도메인명을 기준으로 작성한다.

```ts
interface Quiz {
  quizId: number
  quizTitle: string
  createdAt: string
}
```

```ts
const quiz: Quiz = getQuiz()

const quizList: Quiz[] = getQuizList()
```

## Serializer

- DB 데이터 구조와 프론트엔드 데이터 구조의 변환은 백엔드의 Serializer에서 처리한다.
- snake_case에서 camelCase로의 변환을 프론트엔드 컴포넌트에서 반복하지 않는다.
- Serializer는 프론트엔드에서 필요한 필드만 선택하여 응답 구조를 구성한다.
- 내부 관리용 데이터 및 민감정보를 불필요하게 전달하지 않는다.
- DB 원본 데이터 구조와 프론트엔드 응답 구조를 명확하게 구분한다.
- Serializer는 인증 및 권한 검증을 대체하지 않는다.
- 구체적인 Serializer 디렉터리 구조와 작성 규칙은 백엔드 개발 시점에 별도로 정의한다.

# 13. 조건문 및 코드 흐름

- 복잡한 중첩 조건문을 지양한다.
- 가독성을 높일 수 있는 경우 Early Return 방식을 우선한다.
- Early Return을 모든 조건문에 강제하지 않는다.
- 복잡한 삼항 연산자 및 중첩 삼항 연산자를 지양한다.
- 조건의 의미가 불명확한 경우 의미 있는 변수로 분리한다.
- 코드의 실행 흐름을 쉽게 파악할 수 있도록 작성한다.

권장 예시:

```ts
const getUserName = (user: User | null) => {
  if (!user) return ''

  if (!user.isActive) return ''

  return user.name
}
```

지양하는 예시:

```ts
const getUserName = (user: User | null) => {
  if (user) {
    if (user.isActive) {
      return user.name
    }
  }

  return ''
}
```

# 14. 코드 품질 및 가독성

- 코드의 가독성과 유지보수성을 우선한다.
- 불필요한 추상화 및 과도한 공통화를 지양한다.
- 동일한 로직의 불필요한 중복을 지양한다.
- 반복해서 사용하는 값은 적절하게 상수화한다.
- 사용하지 않는 변수, 함수, 컴포넌트 및 Import를 제거한다.
- 불필요한 주석을 작성하지 않는다.
- 주석은 코드 자체로 파악하기 어려운 이유, 제약사항 및 의도를 설명할 때 작성한다.
- 오류를 숨기기 위한 빈 catch 또는 무분별한 오류 무시를 지양한다.
- 단순한 구현으로 해결할 수 있는 문제에 불필요한 라이브러리를 사용하지 않는다.
- ESLint 및 프로젝트의 코드 포맷팅 설정을 준수한다.
- 기존 코드의 스타일을 변경하기 위한 불필요한 전체 파일 수정 및 리팩터링을 지양한다.
