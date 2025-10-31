import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import profileIcon from '/images/img.png' 
import { getGithubRepos, getGithubUser } from '../store/githubSlice'

const Card = () => {

  const dispatch = useDispatch()
  const { github } = useSelector((state) => state.github)
  
  const [login, setLogin] = useState('')
  useEffect(() => {
    dispatch(getGithubUser(login));
    dispatch(getGithubRepos(login))
  }, [])
  

  return (
    <div className="card">
      <div className="card__right">
        <img
          src={github.avatar_url || profileIcon}
          className="card__avatar"
        />
        <button className="card__right_btn">
          <a href={github.html_url}
          target="_blank" 
          rel="noopener noreferrer" className="card__right_btn_link">
            ПОСЕТИТЬ
            </a>
        </button>
      </div>
      <div className="card__left">
        <p className="card__login">{github.login}</p>
        <p className="card__repositories">Репозиториев: {github.public_repos}</p>
        <p className="card__createdate">Создан: {github.created_at ? new Date(github.created_at).toLocaleDateString() : ''}</p>
        <p className="card__followers">Подписчики: {github.followers}</p>
        <p className="card__following">Подписки: {github.following}</p>
      </div>
    </div>
  )
}

export default Card
