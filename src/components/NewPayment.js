// 1. React 라이브러리를 가져옵니다. JSX 문법을 사용하기 위해 필수적입니다.
import React from "react";

// 2. 자식 컴포넌트인 PaymentForm을 './PaymentForm' 경로에서 가져옵니다.
// 이 컴포넌트는 실제 사용자가 데이터를 입력하는 폼 UI를 가지고 있습니다.
import PaymentForm from "./PaymentForm";
// 3. NewPayment 컴по넌트 전용 스타일시트 파일을 가져옵니다.
// 주로 'new-payment' 클래스에 대한 스타일(예: 배경색, 패딩, 테두리 등)을 정의합니다.
import "./NewPayment.css";

// 4. NewPayment 컴포넌트를 정의합니다.
// 이 컴포넌트의 주된 역할은 PaymentForm을 감싸는 컨테이너 역할을 하는 것입니다.
const NewPayment = () => {
  // 5. 컴포넌트가 화면에 렌더링할 JSX(HTML과 유사한 문법)를 반환합니다.
  return (
    // 6. 'new-payment'라는 CSS 클래스를 가진 div 태그로 전체를 감쌉니다.
    // NewPayment.css 파일에 정의된 스타일이 이 div에 적용되어 전체적인 모양을 만듭니다.
    <div className="new-payment">
      {/* 7. 위에서 가져온 PaymentForm 컴포넌트를 화면에 렌더링합니다. */}
      {/* 즉, NewPayment 컴포넌트는 PaymentForm을 자식으로 포함하는 구조입니다. */}
      <PaymentForm />
    </div>
  );
};

// 8. NewPayment 컴포넌트를 다른 파일(예: App.js)에서 import하여 사용할 수 있도록 내보냅니다(export).
export default NewPayment;
