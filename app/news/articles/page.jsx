// /Users/shin-junwoo/슈퍼코딩/코드 설명/250905/app/news/articles/page.jsx

// 1. React 라이브러리를 가져옵니다.
// JSX(JavaScript XML) 문법을 사용하고 컴포넌트를 정의하기 위해 필요합니다.
// 최신 Next.js 버전에서는 이 import 문이 없어도 자동으로 처리되지만, 명시적으로 작성하는 것이 좋은 습관입니다.
import React from "react";

// 2. 'Articles'라는 이름의 React 함수형 컴포넌트를 정의합니다.
// Next.js의 App Router 방식에서는 폴더 구조가 URL 경로가 되며,
// 폴더 내의 'page.jsx' 또는 'page.js' 파일이 해당 경로의 UI를 담당하는 페이지 컴포넌트가 됩니다.
// 따라서 이 파일은 '/news/articles' URL 경로에 접속했을 때 보여질 페이지를 렌더링합니다.
const Articles = () => {
  // 3. 이 컴포넌트가 화면에 렌더링할 내용을 JSX 형태로 반환(return)합니다.
  // 현재는 "Hello Articles"라는 텍스트를 포함하는 <div> 태그 하나만 반환하고 있습니다.
  return <div>Hello Articles</div>;
};

// 4. 위에서 정의한 'Articles' 컴포넌트를 이 모듈의 기본 내보내기(default export)로 설정합니다.
// 이렇게 해야 Next.js가 이 파일을 페이지로 인식하고 렌더링할 수 있습니다.
export default Articles;
