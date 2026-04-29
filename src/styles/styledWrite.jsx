import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  width: 393px;
  height: 100vh;
  background: linear-gradient(180deg, #ffb33a 0%, #ffe4b8 100%);
`;
export const Header = styled.div`
  margin-top: 24px;
  gap: 9px;
  display: flex;
  flex-direction: row;
  align-items: center;

  img {
    width: 87px;
    height: 7px;
    aspect-ratio: 87/7;
  }

  hr {
    width: 260px;
    height: 1px;
    background: #fff;
    border: none;
  }
`;

export const Body = styled.div`
  margin-top: 25px;
  width: 331px;
  height: 670px;
  border-radius: 27px;
  background: #fff;
  box-shadow: 0 -1px 14px 0 rgba(34, 19, 0, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const BackButton = styled.div`
  width: 8px;
  height: 15px;
  stroke-width: 1.5px;
  stroke: #ff9d00;
  position: absolute;
  top: 22px;
  left: 22px;
  display: flex;
  font-size: 28px;
`;

export const TitleInput = styled.input`
  width: 230px;
  height: 38px;
  color: #4c4c4c;
  text-align: center;
  font-family: Pretendard;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 35px;

  border: none;
  border-bottom: 2px solid #ffb33a;
  outline: none;
`;

export const DateText = styled.div`
  width: 150px;
  height: 38px;
  color: #ff9d00;
  text-align: center;
  font-family: Pretendard;
  font-size: 10px;
  font-style: normal;
  font-weight: 600;
  line-height: 35px; /* 350% */
`;
export const ContentBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 280px;
  height: 560px;
`;

export const ContentInput = styled.textarea`
  margin-top: 15px;
  width: 280px;
  height: 480px;
  border-radius: 15px;
  outline: none;
  resize: none;
  background: transparent;
  border: 2px solid #ffb33a;
  font-family: Pretendard;
  font-size: 12px;
  color: #4c4c4c;
  resize: none;
`;

export const SubmitButton = styled.button`
  width: 145px;
  height: 36px;
  border-radius: 30px;
  background: #ff9d00;

  text-align: center;
  font-family: Pretendard;
  font-size: 14px;
  font-weight: 700;
`;
