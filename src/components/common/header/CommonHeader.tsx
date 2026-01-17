import styles from './CommonHeader.module.scss'

function CommonHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.header__logoBox}>
        <img src="src/assets/images/image-logo.png" alt="" className={styles.header__logoBox__logo} />
        <span className={styles.header__logoBox_title}>PhotoSplash </span> 
      </div>
      <div className={styles.header__profileBox}>
        <span className={styles.header__profileBox__button}>사진 제출 </span> 
        <span className={styles.header__profileBox__button}>북마크 </span> 
        <span className={styles.header__profileBox__userName}>Dev dev@gmail.com </span> 
      </div>       
    </header>
  )
}

export default CommonHeader
