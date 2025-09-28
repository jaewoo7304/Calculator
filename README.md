# Calculator
---
```
let displayText = calculation.replace(/([+\-*/])/g, ' $1 ');
displayText = displayText.replace(/\d+/g, match => Number(match).toLocaleString());
calculationDisplay.value = displayText;
```
---

AI 사용 부분 / 정규 표현식 <br>
/([+\-*/])/g : 정규표현식 <br>
/ ... / : 사이에 있는 내용이 패턴 <br>
([+\-*/]) : () 안에 있는건 그룹 <br>
[ ... ] : 문자 클래스: 안에 있는 문자 중 하나와 매치 <br>
'+ \- * / ': 매치할 문자 <br>
-는 특수 의미가 있어서 앞에 \를 붙여서 이스케이프 필요 <br>
g : global 플래그 : 패턴과 매치되는 모든 문자를 찾아서 바꿈 <br>
' $1 ' : 치환 문자열 <br>
$1 : 첫 번째 그룹을 의미 <br>
' $1 ' : 연산자 앞뒤로 공백 추가 <br>
/[0-9+\-*/.=]|Enter|Backspace|Escape/.test(key) : <br>
key 값(키보드 입력값)이 0~9, 연산자, 등호, 엔터, 백스페이스, 이스케이프 중 하나인지 확인 <br>

---
- forEach() 함수 사용에 관해서 : querySelectorAll 함수의 반환값은 NodeList라는 객체
- 배열에서처럼 forEach() 함수 사용 가능
---
- calculationDisplay : calculation id를 가진 html 태그를 담은 변수 / 사용자 입력 계산식 보여줌
- resultDisplay : result id를 가진 html 태그를 담은 변수 / 계산 결과 보여줌
- const buttons = document.querySelectorAll('button') : html의 모든 button 태그를 NodeList 객체로 담은 변수
- let key = event.key; : 사용자가 키보드로 입력한 키의 값을 key에 저장
- function processInput(value) : 입력을 처리하는 함수 함수명은 동사형으로!!
- calculation = calculation.slice(0,-1) : calculation 문자열의 마지막 문자를 제거
- eval() : calculation 문자열에 포함된 연산을 수행
- resultDisplay.value = Number(result).toLocaleString(); : 계산 결과값을 숫자로 바꾸고 , 를 포함하는 문자열로 바꿔서 화면에 띄우기
- const value = button.textContent; : 클릭된 버튼의 텍스트를 value에 저장
---
### 수정해야 할 점
- 계산식이 길어지면 뒤에 입력한 계산식이 calculationDisplay에 보이지 않음
