// /Users/shin-junwoo/슈퍼코딩/코드 설명/250905/app/new/[id]/page.jsx

// 1. React 라이브러리를 가져옵니다.
// JSX 문법을 사용하기 위해 필요하며, 최신 Next.js에서는 생략할 수 있습니다.
import React from "react";

// 2. 동적 경로를 위한 페이지 컴포넌트를 정의합니다.
// 파일 경로의 '[id]' 부분은 '동적 세그먼트(Dynamic Segment)'를 의미합니다.
// 이는 /new/1, /new/abc 등 '/new/' 뒤에 오는 어떤 값이든 이 페이지 컴포넌트가 처리하도록 만듭니다.
//
// Next.js는 동적 페이지 컴포넌트에 두 가지 특별한 props(속성)를 자동으로 전달합니다:
// - params: URL 경로의 동적 세그먼트 값을 담고 있는 객체입니다.
//   예: URL이 '/new/123'이라면, params는 { id: '123' }이 됩니다.
// - searchParams: URL의 쿼리 스트링(Query String, ? 뒤에 오는 값들)을 담고 있는 객체입니다.
//   예: URL이 '/new/123?test=hello'이라면, searchParams는 { test: 'hello' }가 됩니다.
const NewsIdPage = ({ params, searchParams }) => {
  // 3. 전달받은 params와 searchParams를 서버 콘솔에 출력합니다.
  // 이 컴포넌트는 기본적으로 서버 컴포넌트이므로, console.log는 브라우저가 아닌
  // Next.js 개발 서버가 실행 중인 터미널(서버 측)에 표시됩니다.
  console.log("news id", params.id);
  console.log("searchParams", searchParams);

  // 4. 화면에 렌더링할 JSX를 반환합니다.
  // URL에서 추출한 동적 id 값과 쿼리 파라미터 'test'의 값을 화면에 표시합니다.
  return (
    <div>
      {/* URL 경로에서 가져온 ID 값을 출력합니다. */}
      hello {params.id}
      <br /> {/* 가독성을 위해 줄바꿈을 추가했습니다. */}
      {/* URL 쿼리 스트링에서 'test' 키의 값을 출력합니다. */}
      hello {searchParams.test}
    </div>
  );
};

// 5. 컴포넌트를 기본 내보내기(default export)로 설정합니다.
// Next.js가 이 파일을 페이지로 인식하고 렌더링하기 위해 반드시 필요합니다.
export default NewsIdPage;
