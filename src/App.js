// 1. App.css 파일을 가져옵니다. 이 파일은 App 컴포넌트와 그 자식 컴포넌트들의 전반적인 스타일을 정의합니다.
import "./App.css";
// 2. './components/NewPayment' 경로에서 NewPayment 컴포넌트를 가져옵니다.
// NewPayment 컴포넌트는 결제 정보를 입력하는 폼을 포함하고 있습니다.
import NewPayment from "./components/NewPayment";

// 3. App 컴포넌트를 정의합니다. 이 컴포넌트는 React 애플리케이션의 최상위(루트) 컴포넌트 역할을 합니다.
function App() {
  // 4. App 컴포넌트가 화면에 렌더링할 내용을 반환합니다.
  // 여기서는 NewPayment 컴포넌트 하나만을 렌더링하고 있습니다.
  // 즉, 이 앱을 실행하면 NewPayment 컴포넌트의 내용이 화면에 나타납니다.
  return <NewPayment />;
}

// 5. App 컴포넌트를 다른 파일(예: src/index.js)에서 사용할 수 있도록 내보냅니다(export).
// 이렇게 해야 index.js에서 App 컴포넌트를 불러와 실제 웹 페이지에 렌더링할 수 있습니다.
export default App;
