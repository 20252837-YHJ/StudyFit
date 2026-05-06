##github 사용법 및 javascript 학습을 위한 레포지토리입니다
##모든 코드는 gemini에 의해 생성되었습니다

##Github 사용법
  - git init : 사용할 폴더 지정
  - git remote add origin https://github.com/20252837-YHJ/StudyFit.git : 사용할 레포지토리 지정
  - git branch develop : develop 브랜치 생성
  - git checkout develop : develop 브랜치로 이동
  - git add . : 모든 파일 지정 (장바구니)
  - git commit -m "설명" : 설명과 함께 커밋
  - git merge develop : 현재 브랜치에 develop 브랜치 머지
  - git push origin main : main 브랜치 내용을 github에 업로드

##Javascript 문법
  - const 변수명 = : 재할당이 불가능한 상수 선언
  
  - let 변수명 = : 재할당이 가능한 변수 선언
  
  - document.getElementById : ID 명칭으로 특정 HTML 태그 가져오기
  
  - document.querySelector : CSS 선택자(클래스, 태그 등)로 HTML 태그 가져오기
  
  - addEventListener : 클릭, 입력 등 특정 사건(이벤트)이 발생했을 때 실행할 함수 연결
  
  - function : 특정 기능을 수행하기 위해 재사용 가능한 코드 묶음 정의
  
  - .value : input 등 입력 태그에 사용자가 작성한 값 가져오기
  
  - parseInt : 문자열 형태의 숫자를 정수(숫자) 타입으로 변환
  
  - + : 숫자 더하기 또는 문자열을 하나로 연결
  
  - if / else if / else : 조건에 따라 서로 다른 코드를 실행하는 분기 구조
  
  - <= : 왼쪽 값이 오른쪽 값보다 작거나 같은지 비교
  
  - ! : 참을 거짓으로, 거짓을 참으로 뒤집는 논리 반전 (NOT)
  
  - "" : 텍스트 데이터를 표현하는 빈 문자열
  
  - [ ] : 여러 데이터를 순서대로 담는 배열(리스트) 생성
  
  - .innerText : 태그 안의 텍스트 내용만 가져오거나 수정
  
  - .innerHTML : 태그 안의 HTML 구조를 통째로 가져오거나 수정
  
  - .className : 태그에 적용된 CSS 클래스 이름을 설정하거나 변경
  
  - .style.display : 요소의 시각적 표시 여부(보임/숨김) 등 CSS 스타일 제어
  
  - document.createElement : 메모리상에 새로운 HTML 태그를 생성
  
  - .appendChild : 생성한 태그를 특정 부모 태그의 자식으로 추가
  
  - .forEach : 배열 안의 요소들을 하나씩 꺼내어 반복 작업 수행
  
  `` : 변수를 문자열 안에 쉽게 넣을 수 있는 백틱(템플릿 리터럴)
  
  - ${ } : 백틱 문자열 안에서 변수나 식을 삽입하는 기호
  
  - .scrollIntoView : 특정 태그 위치로 화면을 부드럽게 스크롤 이동
  
  - return : 함수의 실행을 중단하고 결과값을 반환하거나 함수 탈출

## javascript 형식

  ### 1. 함수 선언 (지시서 만들기)
  가장 기본적인 형태로, 어떤 동작을 할지 미리 정의할 때 씁니다.
  ```javascript
  function 함수이름(재료) {
      // 실행할 내용
  }
  ```
  *   **`()`**: 함수가 실행될 때 필요한 재료(매개변수)를 넣습니다.
  *   **`{}`**: 함수의 실제 몸통입니다. 실행될 코드들을 이 안에 묶어줍니다.
  
  ### 2. addEventListener (사건 연결하기)
  특정 태그에 클릭 같은 사건이 일어났을 때 실행할 함수를 연결합니다.
  ```javascript
  태그.addEventListener("사건종류", function() {
      // 사건이 발생하면 실행할 내용
  });
  ```
  *   **`()`**: `addEventListener`라는 큰 기능의 괄호입니다. (사건 종류, 함수) 두 가지를 담습니다.
  *   **`function() { ... }`**: 사건이 터졌을 때 실행될 "익명 함수"입니다. 여기서 `{}` 안에 실제 동작 코드를 짭니다.
  
  ### 3. if / else if (조건문)
  조건에 따라 길을 나눌 때 씁니다.
  ```javascript
  if (조건식) {
      // 조건이 참일 때 실행
  } else if (다른조건) {
      // 다른 조건이 참일 때 실행
  }
  ```
  *   **`()`**: 참인지 거짓인지 판별할 "질문(조건)"을 넣습니다.
  *   **`{}`**: 그 질문이 맞았을 때 실행할 "행동"을 담습니다.
  
  ### 4. forEach (반복하기)
  리스트 안의 알맹이들을 하나씩 꺼내서 처리합니다.
  ```javascript
  배열.forEach(function(알맹이) {
      // 각 알맹이로 수행할 작업
  });
  ```
  *   `()`: `forEach`의 괄호 안에 `function(알맹이)`를 통째로 넣습니다.
  *   `{}`: 꺼내온 알맹이 하나하나에 적용할 코드를 적습니다.
  
  ### 5. `${ }` (템플릿 리터럴)
  백틱(`` ` ``) 안에서 변수를 문장 속에 자연스럽게 끼워 넣을 때 씁니다.
  ```javascript
  const name = "이름";
  const message = `안녕하세요 ${name}님!`; 
  ```
  *   `{}`: 문자열 안에서 변수임을 표시하는 영역입니다. 반드시 앞에 `$`가 붙어야 합니다.

##javascript 문법 - 추가
  alert("메시지") : 브라우저에 단순 알림창을 띄움
  
  confirm("질문") : 확인/취소 선택창을 띄우고 참(true) 또는 거짓(false) 값을 반환함
  
  prompt("메시지") : 사용자에게 직접 텍스트를 입력받는 입력창을 띄움
  
  console.log(값) : 개발자 도구(F12) 콘솔창에 특정 값을 출력하여 확인 함
  
  console.error("에러") : 콘솔창에 빨간색 경고 메시지를 출력하여 에러를 표시함
  
  setTimeout(함수, 시간) : 설정한 시간(ms)이 지난 뒤에 특정 함수를 딱 한 번 실행함
  
  setInterval(함수, 시간) : 설정한 시간(ms) 간격마다 특정 함수를 반복해서 실행함
  
  Math.random() : 0 이상 1 미만의 무작위 소수를 생성함
  
  Math.floor(숫자) : 소수점 이하 숫자를 버리고 가장 가까운 정수로 내림함
  
  Math.round(숫자) : 소수점 첫째 자리에서 반올림하여 정수를 반환함
  
  isNaN(값) : 입력값이 숫자가 아닌지 판별하여 맞으면 참(true)을 반환함
  
  Number(값) : 문자열이나 다른 데이터를 숫자 타입으로 변환함
  
  String(값) : 숫자나 다른 데이터를 문자열 타입으로 변환함
  
  window.scrollTo(x, y) : 설정한 좌표(x, y) 위치로 화면 스크롤을 즉시 이동시킴

## javascript 게시판용 문법

  const list = [ ] : 여러 개의 게시글 데이터를 담아둘 빈 배열(리스트) 생성
  
  배열.push(데이터) : 배열의 맨 뒤에 새로운 데이터(게시글)를 추가하기
  
  배열.splice(인덱스, 개수) : 특정 위치의 데이터를 삭제하기 (게시글 삭제 기능)
  
  배열.length : 현재 배열에 담긴 데이터의 총 개수 가져오기
  
  JSON.stringify(데이터) : 자바스크립트 객체나 배열을 저장 가능한 문자열로 변환하기
  
  JSON.parse(문자열) : 저장된 문자열을 다시 자바스크립트 객체나 배열로 복원하기
  
  localStorage.setItem("키", "값") : 브라우저를 껐다 켜도 데이터가 남도록 로컬 저장소에 저장하기
  
  localStorage.getItem("키") : 로컬 저장소에 저장된 데이터를 불러오기
  
  new Date() : 게시글 작성 시 현재 날짜와 시간을 가져오기
  
  .toLocaleString() : 날짜 데이터를 사용자가 읽기 좋은 지역 날짜 형식으로 변환하기
  
  이벤트객체.preventDefault() : 폼 제출 시 페이지가 새로고침되는 기본 동작을 막기

## 코드예시

// 1. 게시글 저장 (배열에 넣고 로컬스토리지에 저장)
let boardList = [];
const newPost = { title: "안녕", content: "반가워" };

boardList.push(newPost); // 배열에 추가
localStorage.setItem("myBoard", JSON.stringify(boardList)); // 로컬에 저장

// 2. 게시글 불러오기
const savedData = localStorage.getItem("myBoard");
if (savedData) {
    boardList = JSON.parse(savedData); // 문자열을 다시 배열로 복구
}

// 3. 게시글 화면에 뿌리기
boardList.forEach(function(post) {
    const postDiv = document.createElement("div");
    postDiv.innerText = `${post.title} : ${post.content}`;
    document.body.appendChild(postDiv);
});
