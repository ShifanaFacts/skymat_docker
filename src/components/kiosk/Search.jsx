"use client";
import React from "react";
import styled from "styled-components";
import { BsSearch } from "react-icons/bs";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const SearchContainer = styled.div`
  width: 70%;
  height: 60px;
  padding: 10px;
  display: flex;
  align-items: center;
  border: 0.5px solid #fff;
  border-radius: 50px;
  ${"" /* margin-bottom: 60px; */}
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 15px 25px;
  border: none;
  background: none;
  outline: none;
  color: #fff;
  font-size: 24px;
`;

const iconStyle = {
  fontSize: "30px",
  color: "#fff",
  cursor: "pointer",
  marginRight: "10px",
};

const Search = () => {
  // functions
  const handleSearchTextChange = (e) => {};
  const fetchSearchResults = () => {};
  return (
    <div className="w-[70%] h-[60px] p-[10px] flex items-center border border-white border-opacity-50 rounded-full">
    <input
      className="w-full py-[15px] px-[25px] border-none bg-transparent outline-none text-white text-[24px]"
      onChange={handleSearchTextChange}
    />
    <BsSearch
      className="text-white text-[30px] cursor-pointer mr-[10px]"
    />
  </div>
  );
};

export default Search;
