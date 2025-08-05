// 1. React 라이브러리와 상태 관리를 위한 useState 훅을 가져옵니다.
import React, { useState } from "react";

// 2. 폼의 스타일을 정의한 CSS 파일을 가져옵니다. (PaymentForm.js와 동일한 CSS를 공유)
import "./PaymentForm.css";

// 3. 주석에 명시된 대로, 이 컴포넌트는 여러 입력 상태를 '각각의 state'로 다루는 방법을 보여줍니다.
// 파일 이름은 PaymentForm2.js이지만 컴포넌트 이름이 PaymentForm으로 되어 있어 PaymentForm2로 수정했습니다.
const PaymentForm2 = () => {
  // 4. '이름' 입력을 위한 상태를 별도로 선언합니다. 초기값은 빈 문자열("")입니다.
  const [name, setName] = useState("");
  // 5. '금액' 입력을 위한 상태를 별도로 선언합니다. 초기값은 0입니다.
  const [price, setPrice] = useState(0);
  // 6. '날짜' 입력을 위한 상태를 별도로 선언합니다. 초기값은 null(선택되지 않음)입니다.
  const [today, setToday] = useState(null);

  // 7. '이름' 입력 필드의 값이 변경될 때 호출되는 핸들러 함수입니다.
  // setName 함수를 호출하여 'name' 상태만 직접 업데이트합니다.
  const inputTypeTextChangeHandler = (event) => {
    setName(event.target.value);
  };

  // 8. '금액' 입력 필드의 값이 변경될 때 호출되는 핸들러 함수입니다.
  // setPrice 함수를 호출하여 'price' 상태만 직접 업데이트합니다.
  const inputTypeNumberChangeHandler = (event) => {
    setPrice(event.target.value);
  };

  // 9. '날짜' 입력 필드의 값이 변경될 때 호출되는 핸들러 함수입니다.
  // setToday 함수를 호출하여 'today' 상태만 직접 업데이트합니다.
  const inputTypeDateChangeHandler = (event) => {
    setToday(event.target.value);
  };

  // 10. '결제 추가' 버튼을 클릭했을 때 호출되는 핸들러 함수입니다.
  const buttonSubmitHandler = () => {
    // 각 상태 변수에 저장된 값을 조합하여 하나의 객체로 만듭니다.
    const paymentData = {
      name: name,
      price: price,
      today: today,
    };
    // 생성된 객체를 콘솔에 출력합니다.
    // 실제 앱에서는 이 데이터를 부모 컴포넌트로 전달해야 합니다.
    console.log(paymentData);
  };

  // 11. 컴포넌트가 화면에 렌더링할 JSX를 반환합니다.
  return (
    // form의 기본 제출 동작(새로고침)을 막기 위해 button의 type을 "button"으로 설정합니다.
    <form>
      <div className="new-payment__controls">
        <div className="new-payment__control">
          <label>이름</label>
          <input
            type="text"
            // value와 onChange를 state와 핸들러 함수에 연결하여 제어 컴포넌트로 만듭니다.
            value={name}
            onChange={inputTypeTextChangeHandler}
          />
        </div>
        <div className="new-payment__control">
          <label>금액</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={price}
            onChange={inputTypeNumberChangeHandler}
          />
        </div>
        <div className="new-payment__control">
          <label>날짜</label>
          <input
            type="date"
            min="2019-01-01"
            max="2022-12-31"
            value={today}
            onChange={inputTypeDateChangeHandler}
          />
        </div>
      </div>
      <div className="new-payment__actions">
        <button type="button" onClick={buttonSubmitHandler}>
          결제 추가
        </button>
      </div>
    </form>
  );
};

// 12. PaymentForm2 컴포넌트를 다른 파일에서 사용할 수 있도록 내보냅니다.
export default PaymentForm2;
