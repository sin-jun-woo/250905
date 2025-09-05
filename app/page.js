// /Users/shin-junwoo/슈퍼코딩/코드 설명/250905/app/page.js

// 1. Next.js 및 라이브러리에서 필요한 모듈들을 가져옵니다.
import Image from "next/image"; // Next.js의 최적화된 이미지 컴포넌트 (현재 코드에서는 사용되지 않음)
import styles from "./page.module.css"; // CSS 모듈을 사용한 스타일링 파일 (현재 코드에서는 사용되지 않음)
import Link from "next/link"; // 페이지 간 클라이언트 사이드 네비게이션을 위한 컴포넌트
import { prisma } from "./db"; // Prisma 클라이언트 인스턴스를 가져옵니다. 데이터베이스와 상호작용하는 데 사용됩니다.

// 2. Home 페이지를 위한 기본(default) 컴포넌트를 정의합니다.
// 'async' 키워드가 붙어 있어, 이 컴포넌트는 서버에서 렌더링되는 '서버 컴포넌트'임을 나타냅니다.
// 서버 컴포넌트 안에서는 await를 사용하여 비동기 작업을 직접 처리할 수 있습니다.
export default async function Home() {
  // 3. [데이터 생성] 페이지가 렌더링될 때마다 Prisma를 사용해 데이터베이스에 새로운 'todo' 항목을 생성합니다.
  // '테스트 데이터'라는 제목을 가진 새로운 레코드가 'todo' 테이블에 추가됩니다.
  // 🚨 주의: 이 코드는 페이지를 새로고침할 때마다 새로운 데이터를 계속 생성하므로, 테스트 목적 외에는 적합하지 않습니다.
  await prisma.todo.create({ data: { title: "테스트 데이터" } });

  // 4. [데이터 조회] Prisma를 사용해 'todo' 테이블의 모든 항목을 조회합니다.
  const todos = await prisma.todo.findMany();

  // 5. 조회된 데이터를 서버 측 콘솔에 출력합니다. (브라우저 콘솔이 아닌, 터미널에 표시됩니다.)
  console.log("todos", todos);

  // 6. 페이지에 렌더링할 JSX를 반환합니다.
  return (
    <div>
      <h1>Hello Next.js</h1>
      {/* '/news' 경로로 이동하는 링크를 생성합니다. */}
      <Link href="/news">Go to News</Link>

      {/* 7. [데이터 표시] 데이터베이스에서 가져온 모든 'todo' 항목을 화면에 표시합니다. */}
      {/* todos 배열을 순회하며 각 todo 항목의 제목(title)을 <h1> 태그로 렌더링합니다. */}
      {todos.map((todo) => (
        // 💡 개선 제안: React에서 리스트를 렌더링할 때는 각 요소에 고유한 'key' prop을 제공해야 합니다.
        // 예: <h1 key={todo.id}>{todo.title}</h1>
        // 또한, 한 페이지에 여러 개의 <h1> 태그를 사용하는 것은 웹 접근성 및 SEO에 좋지 않으므로,
        // <h2>, <p>, <div> 등의 다른 태그를 사용하는 것이 좋습니다.
        <h1>{todo.title}</h1>
      ))}
    </div>
  );
}
