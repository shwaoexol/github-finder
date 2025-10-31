import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getGithubRepos } from '../store/githubSlice'

const Sort = () => {

  const dispatch = useDispatch()
  const { repos } = useSelector((state) => state.github)
  const [sort, setSort] = useState('name')

  useEffect(() => {
    dispatch(getGithubRepos())
  }, [])

  const sortRepos = () => {
    const sorted = [...repos].sort((a,b) => {
      if(sort == 'name') return a.name.localeCompare(b.name);
      if(sort == 'stars') return b.stargazers_count - a.stargazers_count
      if(sort == 'date') return new Date(b.created_at) - new Date(a.created_at)
        return ''
    })
    return sorted
  }
  return (
    <>
    <div className="repos">
      <h3 className="repos__sort-title">Сортировка</h3>
      <div className="repos__sort-btns">
        <button onClick={() => setSort('name')}>ИМЯ</button>
        <button onClick={() => setSort('stars')}>ЗВЕЗДЫ</button>
        <button onClick={() => setSort('date')}>ДАТА</button>
      </div>
      <div className="repos__lists">
        {repos && sortRepos().map((rep) => (
          <div className="repos__list" key={rep.id}>
            <div className="repos__info">
              <p className="repos__name">{rep.name}</p>
              <p className="star__count">Кол-во звёзд: {rep.stargazers_count}</p>
              <p className="create__date">Дата добавления: {new Date(rep.created_at).toLocaleDateString()}</p>
            </div>
            <button className="repos__list_btn">
                <a href={rep.html_url}
                target="_blank"
                rel="noopener noreferrer" className="repos__list_btn_link">
                  ПОСЕТИТЬ
                </a>
              </button>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default Sort
           