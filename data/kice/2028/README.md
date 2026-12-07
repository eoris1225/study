# 2028학년도 수능 예시문항 (한국교육과정평가원, 2026-12-07 사용자가 줌)

| 파일 | 내용 |
|---|---|
| math_q.pdf / math_a.pdf / math_analysis.pdf | 수학 문제지(30문항) / 정답표 / 예시문항 분석 |
| korean_q.pdf / korean_a.pdf / korean_analysis.pdf | 국어 |
| society_q.pdf / society_a.pdf / society_analysis.pdf | 통합사회 |
| science_q.pdf / science_a.pdf / science_analysis.pdf | 통합과학 |

문항 그림은 tools/exam_crop.py로 잘라 img/kice/<key>/ 에 둔다. 수학 (math.html 실전):

    python3 tools/exam_crop.py data/kice/2028/math_q.pdf data/kice/2028/math_a.pdf --key 2028ex \
      --title "2028학년도 수능 예시문항" --bank-src "2028학년도 예시문항" \
      --units "1:A,10:A,22:A,30:A,7:B,16:B,19:B,4:C,14:C,24:C,27:C,2:D,18:D,5:E,11:E,15:E,25:E,28:E,8:F,17:F,20:F,23:F,3:G,21:G,9:H,12:H,29:H,6:I,13:I,26:I"

단원(--units)은 예시문항 분석자료의 영역별 문항 수와 이동훈 기출 분류로 정함.
