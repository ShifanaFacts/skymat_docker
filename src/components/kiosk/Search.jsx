'use client'
import React from 'react'
import styled from 'styled-components'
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
  ${'' /* margin-bottom: 60px; */}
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
    const handleSearchTextChange = (e) => {
        console.log(e.target.value, 'searchtext');
    }
    const fetchSearchResults = () => {

    }
    return (
        <SearchContainer>
            <StyledInput onChange={handleSearchTextChange} />
            <BsSearch style={iconStyle} />
        </SearchContainer>
    )
}

export default Search