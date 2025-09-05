// /Users/shin-junwoo/슈퍼코딩/코드 설명/250905/app/db.js

// 1. Prisma 클라이언트를 사용하기 위해 @prisma/client 패키지에서 PrismaClient 클래스를 가져옵니다.
import { PrismaClient } from "@prisma/client";

// 2. 전역 객체(globalThis)를 `globalForPrisma`라는 변수에 할당합니다.
//    - `globalThis`는 실행 환경(브라우저, Node.js 등)에 상관없이 항상 전역 객체를 가리키는 표준 방식입니다.
//    - 이 전역 객체를 사용해 Prisma Client 인스턴스를 저장하고 재사용할 것입니다.
const globalForPrisma = globalThis;

// 3. Prisma Client 인스턴스를 생성하거나, 이미 존재하면 재사용합니다.
//    - `globalForPrisma.prisma`에 이미 Prisma Client 인스턴스가 있는지 확인합니다.
//    - 있으면(?? 왼쪽이 true), 그 인스턴스를 그대로 `prisma` 변수에 할당합니다.
//    - 없으면(?? 왼쪽이 false), `new PrismaClient()`를 호출하여 새로운 인스턴스를 생성하고 `prisma` 변수에 할당합니다.
//    - 이 로직 덕분에 파일이 다시 로드되어도 불필요하게 새로운 데이터베이스 연결이 생성되는 것을 막을 수 있습니다.
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// 4. 개발 환경(development)에서만 Prisma Client 인스턴스를 전역 객체에 저장합니다.
//    - `process.env.NODE_ENV`는 현재 실행 환경을 나타내는 환경 변수입니다. (예: 'development', 'production')
//    - 프로덕션 환경('production')이 아닐 경우(즉, 개발 환경일 경우),
//      위에서 생성하거나 재사용한 `prisma` 인스턴스를 `globalForPrisma.prisma`에 할당합니다.
//    - 이렇게 하면 Next.js의 '핫 리로딩(Hot Reloading)' 기능으로 인해 이 파일의 코드가 다시 실행될 때,
//      3번 라인에서 이전에 저장된 인스턴스를 재사용할 수 있게 됩니다.
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
