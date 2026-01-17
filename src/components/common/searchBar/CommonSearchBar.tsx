import styles from './CommonSearchBar.module.scss'

function CommonSearchBar() {
  return (
    <div className={styles.searchBar}>     
        <div className={styles.searchBar__search}>
            <input type="text" className={styles.searchBar__search__input} placeholder="Search photos" />
            <img src="src/assets/icons/icon-search.svg" alt="" />
        </div>
    </div>
  )
}

export default CommonSearchBar
