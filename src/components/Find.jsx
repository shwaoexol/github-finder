import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { getGithubRepos, getGithubUser } from '../store/githubSlice';
import '../scss/main.scss'

const Find = () => {

  const dispatch = useDispatch();
  const [username, setUsername] = useState('');

  const searchForm = (event) => {
    event.preventDefault();
    dispatch(getGithubUser(username));
    dispatch(getGithubRepos(username));
    setUsername('')
  }

  return (
    <>
     <div className="find">
      <input 
      type="text"
      placeholder='Введите имя пользователя'
      value={username}
      onChange={(event) => setUsername(event.target.value)}
      />
      <button onClick={searchForm} className="search__btn">НАЙТИ</button>
     </div>
      
    </>
  )
}

export default Find