// /Users/shin-junwoo/슈퍼코딩/코드 설명/250905/app/news/page.jsx

// 1. React 라이브러리를 가져옵니다.
// JSX 문법을 사용하고 컴포넌트를 정의하기 위해 필요합니다.
// 최신 Next.js 버전에서는 이 import 문이 없어도 자동으로 처리되지만, 명시적으로 작성하는 것이 좋습니다.
import React from "react";

// 2. 'News'라는 이름의 React 함수형 컴포넌트를 정의합니다.
// Next.js의 App Router에서는 폴더 구조가 URL 경로가 됩니다.
// 'app/news' 폴더 안의 'page.jsx' 파일은 '/news' URL 경로에 접속했을 때 보여질 페이지를 담당합니다.
const News = () => {
  // 3. 이 컴포넌트가 화면에 렌더링할 내용을 JSX 형태로 반환합니다.
  // 현재는 "Hello news"라는 텍스트를 <h1> 태그로 감싼 <div>를 반환하고 있습니다.
  return (
    <div>
      <h1>Hello news</h1>
    </div>
  );
};

// 4. 'News' 컴포넌트를 이 모듈의 기본 내보내기(default export)로 설정합니다.
// Next.js가 이 파일을 페이지 컴포넌트로 인식하고 렌더링하기 위해 이 설정이 반드시 필요합니다.
export default News;
