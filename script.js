/* ==========================================
   1. 준비 단계: HTML 요소들을 JS 변수에 담기
   ========================================== */

// 입력창 관련
const nicknameInput = document.getElementById('nicknameInput');
const concernInput = document.getElementById('concernInput');

// 버튼 및 결과 섹션
const submitBtn = document.getElementById('submitBtn');
const resultSection = document.getElementById('resultSection');

// 결과가 표시될 텍스트 영역
const resultTitle = document.getElementById('resultTitle'); // 결과 제목 (닉네임 포함)
const scoreText = document.getElementById('scoreText');     // 총점 표시
const typeText = document.getElementById('typeText');       // 유형 이름
const descriptionText = document.getElementById('descriptionText'); // 유형 설명
const recommendationList = document.getElementById('recommendationList'); // 추천 카드 리스트


/* ==========================================
   2. 실행 단계: 버튼 클릭 이벤트 리스너
   ========================================== */

submitBtn.addEventListener('click', function() {
    
    /* --- ① 입력값 가져오기 및 검증 --- */
    
    // 텍스트 입력값
    const nickname = nicknameInput.value;
    const concern = concernInput.value;

    // 닉네임이 비어있는지 확인
    if (!nickname) {
        alert("닉네임을 입력해주세요!");
        return; // 함수 종료 (다음 코드로 넘어가지 않음)
    }

    // 학습 고민이 비어있는지 확인
    if (!concern) {
        alert("학습 고민을 입력해주세요!");
        return;
    }

    // 라디오 버튼 점수 가져오기 (각 질문에서 체크된 항목 찾기)
    const q1 = document.querySelector('input[name="question1"]:checked');
    const q2 = document.querySelector('input[name="question2"]:checked');
    const q3 = document.querySelector('input[name="question3"]:checked');
    const q4 = document.querySelector('input[name="question4"]:checked');
    const q5 = document.querySelector('input[name="question5"]:checked');

    // 질문 중 하나라도 선택되지 않았을 경우
    if (!q1 || !q2 || !q3 || !q4 || !q5) {
        alert("5개 질문에 모두 답변해주세요!");
        return;
    }


    /* --- ② 점수 계산하기 --- */
    
    // parseInt를 사용해 글자 "5"를 숫자 5로 변환하여 더함
    const totalScore = parseInt(q1.value) + 
                       parseInt(q2.value) + 
                       parseInt(q3.value) + 
                       parseInt(q4.value) + 
                       parseInt(q5.value);


    /* --- ③ 조건문으로 결과 유형 나누기 --- */
    
    let type = "";
    let description = "";
    let cards = [];

    if (totalScore <= 10) {
        type = "안정형";
        description = "현재 학습 흐름이 비교적 안정적입니다.";
        cards = ["현재 루틴 유지하기", "복습 주기 만들기", "어려운 과목 먼저 처리하기"];
    } else if (totalScore <= 17) {
        type = "계획 보완형";
        description = "계획과 우선순위 정리가 필요합니다.";
        cards = ["오늘 할 일 3개만 정하기", "공부 시작 시간 고정하기", "과제를 작은 단위로 쪼개기"];
    } else {
        type = "집중 관리형";
        description = "집중력, 마감 관리, 루틴 개선이 필요합니다.";
        cards = ["25분 집중 + 5분 휴식 사용하기", "휴대폰을 시야 밖에 두기", "마감 하루 전 점검 시간 만들기"];
    }


    /* --- ④ 결과 화면에 출력하기 --- */
    
    // 텍스트 내용 채우기
    // ` `(백틱)을 사용하면 글자 사이에 변수를 쉽게 넣을 수 있습니다.
    resultTitle.innerText = `${nickname}님의 학습 유형은 [${type}]입니다.`;
    scoreText.innerText = `총점: ${totalScore}점`;
    typeText.innerText = type;
    descriptionText.innerText = description;

    // 추천 카드 3개 생성 및 추가
    recommendationList.innerHTML = ""; // 기존에 있던 내용을 깨끗이 비움
    
    cards.forEach(function(cardText) {
        // 새 div 요소를 만들어서 카드 형태로 추가
        const cardItem = document.createElement('div');
        cardItem.innerText = cardText;
        cardItem.className = "recommend-card"; // CSS에서 디자인할 클래스 이름
        recommendationList.appendChild(cardItem);
    });


    /* --- ⑤ 결과 영역 보이기 --- */
    
    // CSS에서 display: none;으로 숨겨둔 영역을 보이게 함
    resultSection.style.display = "block";
    
    // 화면을 결과창 위치로 부드럽게 이동 (선택 사항)
    resultSection.scrollIntoView({ behavior: 'smooth' });
});