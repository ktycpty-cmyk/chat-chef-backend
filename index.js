import express from "express";
import cors from "cors";
import OpenAI from "openai";
import * as dotenv from "dotenv";
/**
 * 설치할 패키지
 * 1. express : node.js 를 사용해서 손쉽게 서버를 구성할 수 있도록 도와주는 라이브러리
 * 2. cors : 웹 브라우저에서 다른 출처의 서버 자원에 접근할 수 있도록 허용하는 보안 체계
 * 3. openai  
 * 4. dotenv : API Key 
 */

// Express 애플리케이션 객체 생성
const app = express()

// cors 설정
app.use(cors())

// Json 설정
// 프론트엔드에서 받은 Json형태의 데이터를 자바스크립트 객체로 파싱(변환)하여 사용
app.use(express.json()); // for parsing application/jso
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

// 서버 실행
app.listen(8080, () => {
  console.log("서버 ON")
})