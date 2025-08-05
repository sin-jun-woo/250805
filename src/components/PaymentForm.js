// 1. React와 useState 훅을 가져옵니다.
import React, { useState } from "react";

// 2. PaymentForm 컴포넌트의 스타일을 정의한 CSS 파일을 가져옵니다.
import "./PaymentForm.css";

// 3. 주석에 명시된 대로, 이 컴포넌트는 여러 입력 상태를 '하나의 객체'로 관리하는 방식을 보여줍니다.
// 이는 PaymentForm2.js에서 각 상태를 개별적으로 관리하는 방식과 대조됩니다.
const PaymentForm = () => {
  // 4. useState를 사용하여 폼의 모든 입력 값을 포함하는 단일 객체 'objectState'를 생성합니다.
  // name, price, today라는 세 개의 속성을 가진 객체로 상태를 초기화합니다.
  const [objectState, setObjectState] = useState({
    name: "",
    price: 0,
    today: null,
  });

  // 5. '이름' 입력 필드의 값이 변경될 때마다 호출되는 핸들러 함수입니다.
  const inputTypeTextChangeHandler = (event) => {
    // 6. setObjectState를 사용하여 상태를 업데이트합니다.
    // (prevState) => ({...}) 형태(함수형 업데이트)를 사용하는 것이 중요합니다.
    // 이는 React가 상태 업데이트를 예약(batch) 처리할 때 발생할 수 있는
    // 이전 상태(stale state) 문제를 방지하는 가장 안전한 방법입니다.
    // '...' (스프레드 문법)을 사용해 이전 상태 객체(prevState)를 복사한 후,
    // 'name' 속성만 새로운 값(event.target.value)으로 덮어씁니다.
    // 이렇게 하지 않으면 price와 today 값이 사라지게 됩니다.
    setObjectState((prevState) => ({ ...prevState, name: event.target.value }));
  };

  // 7. '금액' 입력 필드 값이 변경될 때 호출되는 핸들러 함수입니다.
  const inputTypeNumberChangeHandler = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      price: event.target.value,
    }));
  };

  // 8. '날짜' 입력 필드 값이 변경될 때 호출되는 핸들러 함수입니다.
  const inputTypeDateChangeHandler = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      today: event.target.value,
    }));
  };

  // 9. '결제 추가' 버튼을 클릭했을 때 호출되는 핸들러 함수입니다.
  const buttonSubmitHandler = () => {
    // 현재는 입력된 상태 값을 콘솔에 출력하는 역할만 합니다.
    console.log("name", objectState.name);
    console.log("price", objectState.price);
    console.log("today", objectState.today);
    // 실제 애플리케이션에서는 이 데이터를 부모 컴포넌트로 전달하거나 서버로 전송하는 로직이 필요합니다.
  };

  // 10. 컴포넌트가 화면에 렌더링할 JSX를 반환합니다.
  return (
    // 11. <form> 태그는 제출(submit) 기본 동작이 있지만, 여기서는 button의 type="button"으로 설정하여
    // 페이지 새로고침을 막고 onClick 이벤트로 직접 제어합니다.
    <form>
      <div className="new-payment__controls">
        <div className="new-payment__control">
          <label>이름</label>
          <input
            type="text"
            // value와 onChange를 state와 핸들러 함수에 연결하여 제어 컴포넌트(Controlled Component)로 만듭니다.
            value={objectState.name}
            onChange={inputTypeTextChangeHandler}
          />
        </div>
        <div className="new-payment__control">
          <label>금액</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={objectState.price}
            onChange={inputTypeNumberChangeHandler}
          />
        </div>
        <div className="new-payment__control">
          <label>날짜</label>
          <input
            type="date"
            min="2019-01-01"
            max="2022-12-31"
            value={objectState.today}
            onChange={inputTypeDateChangeHandler}
          />
        </div>
      </div>
      <div className="new-payment__actions">
        {/* 12. type="submit"이 아닌 "button"으로 설정하여 form의 기본 제출 동작을 막습니다. */}
        <button type="button" onClick={buttonSubmitHandler}>
          결제 추가
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;
