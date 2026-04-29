import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as W from "../styles/styledWrite";

const Write = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const date = "2026.03.31";

  const goBack = () => {
    navigate("/");
  };

  const handleSubmit = () => {
    console.log("제목:", title);
    console.log("날짜:", date);
    console.log("내용:", content);
  };

  return (
    <W.Container>
      <W.Header>
        <img
          src={`${process.env.PUBLIC_URL}/images/likelion_logo.png`}
          alt="logo"
        />
        <hr />
      </W.Header>

      <W.Body>
        <W.BackButton onClick={goBack}>
          <img
            src={`${process.env.PUBLIC_URL}/images/backBtn.svg`}
            alt="back"
            width="30px"
          />
        </W.BackButton>

        <W.TitleInput
          placeholder="제목을 입력해주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <W.ContentBox>
          <W.DateText>{date}</W.DateText>

          <W.ContentInput
            placeholder="내용 입력"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </W.ContentBox>

        <W.SubmitButton onClick={handleSubmit}>작성하기</W.SubmitButton>
      </W.Body>
    </W.Container>
  );
};

export default Write;
