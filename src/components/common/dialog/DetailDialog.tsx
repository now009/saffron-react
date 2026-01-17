import { useEffect, useState } from 'react'
import type { CardDTO, Tag } from '@/pages/index/types/card'
import styles from './DetailDialog.module.scss'
// import toast, { toastConfig } from 'react-simple-toasts'
// import 'react-simple-toasts/dist/theme/dark.css'

interface Props {
    data: CardDTO
    handleDialog: (eventValue: boolean) => void
}

function DetailDialog({data , handleDialog }: Props) {

  // 다이얼로그 끄기
  const closeDialog = (event: React.MouseEvent<HTMLElement, MouseEvent>) => {

        handleDialog(false)
        event.stopPropagation()
   }

  return ( 
    <div className={styles.container}>
        <div className={styles.container__dialog}>
            <div className={styles.container__dialog_header}>
                    <div className={styles.close}>
                        <button className={styles.close__button} onClick={closeDialog}>
                            {/* 구글 아이콘을 사용 */}
                            <span className="material-symbols-outlined" style={{ fontSize: 28 + 'px' }}>
                                close
                            </span>
                        </button>
                        <img src={data.user.profile_image.small} alt="사진작가 프로필 사진" className={styles.close__authorImage} />
                        <span className={styles.close__authorName}>{data.user.name}</span>
                    </div>
                    <div className={styles.bookmark}>
                        <button className={styles.bookmark__button}>                            
                            {/* 구글 아이콘을 사용 */}
                                <span className="material-symbols-outlined" style={{ fontSize: 16 + 'px' }}>
                                favorite
                            </span>
                        </button>
                        <button className={styles.bookmark__button}>다운로드</button>
                    </div>
            </div>
            <div className={styles.container__dialog_body}>
                <img src={data.urls.small} alt="상세이미지" className={styles.image} />
            </div> 
            <div className={styles.container__dialog_footer}>
                    <div className={styles.infoBox}>
                        <div className={styles.infoBox__item}>
                            <span className={styles.infoBox__item__label}>이미지 크기</span>
                            <span className={styles.infoBox__item__value}>{data.width} X {data.height}</span>
                        </div>
                        <div className={styles.infoBox__item}>
                            <span className={styles.infoBox__item__label}>업로드</span>
                            <span className={styles.infoBox__item__value}>{data.created_at.split('T')[0]}</span>
                        </div>
                        <div className={styles.infoBox__item}>
                            <span className={styles.infoBox__item__label}>마지막업데이트</span>
                            <span className={styles.infoBox__item__value}>{data.updated_at.split('T')[0]}</span>
                        </div>
                        <div className={styles.infoBox__item}>
                            <span className={styles.infoBox__item__label}>다운로드</span>
                            <span className={styles.infoBox__item__value}>{data.likes}</span>
                        </div>
                    </div>
                    <div className={styles.tagBox}>
                        <div className={styles.tagBox__tag}>
                            {/* {data.tags.map((tag: Tag) => {
                                return (
                                    <div className={styles.tagBox__tag} key={tag.title}>
                                        {tag.title}
                                    </div>
                                )
                            })} */}

                        </div>
                    </div>
            </div>             
        </div>
    </div>
  )
}

export default DetailDialog
