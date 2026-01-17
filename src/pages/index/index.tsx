import { useState } from 'react'
import { useRecoilValue } from 'recoil'
import { imageData } from '@recoil/selectors/imageSelector'

import CommonHeader from '@/components/common/header/CommonHeader'
import CommonNav from '@/components/common/navigation/CommonNav'
import CommonSearchBar from '@/components/common/searchBar/CommonSearchBar'
import CommonFooter from '@/components/common/footer/CommonFooter'
import Card from './components/Card'
import DetailDialog from '@components/common/dialog/DetailDialog'

// CSS
import styles from './styles/index.module.scss'
import type { CardDTO } from './types/card'


function index() {


  //const getData = async () => {
    // 데이터 가져오는 로직 작성

    //const API_URL = 'https://api.unsplash.com/search/photos'
    //const API_KEY = 'C4gkleXdWg959prfE5XQUS81UTblWb_P-acYTRFVxc4'
    //const PER_PAGE = 20
    //
    //const searchValue = 'Korea'
    //const pageValue = 100

    //try {
    //    const res = await axios.get(API_URL, {
    //        params: { query: searchValue, page: pageValue, per_page: PER_PAGE },
    //        headers: { Authorization: `Client-ID ${API_KEY}` }
    //    });
    //     console.log(res)

    //     //res.data.results 배열에서 이미지 URL만 추출
    //     //const urls = res.data.results.map((item: any) => item.urls.small);

    //     if(res.status === 200){
    //        setImgUrls(res.data.results);       
    //     }

    // } catch (error) {
    //     console.error(error)
    // }
  //

  //   useEffect(() => {
  //   getData()
  // }, [])

  const imgSelector = useRecoilValue(imageData); 
  const [imgData, setImgData] = useState<CardDTO[]>([]) // 이미지 상세 다이얼로그에 전달할 데이터 State;
  const [open, setOpen] = useState<boolean>(false) // 이미지 상세 다이얼로그 발생(관리) State

  const CARD_LIST = imgSelector.data.results.map((card: CardDTO) => (
    <Card data={card} key={card.id} handleDialog={setOpen} handleSetData={setImgData}/>
  ));

  return (
    <div className={styles.page}>

      {/* 공통 헤더 UI 영역 */}
      <CommonHeader />

      {/* 공통 네비게이션 UI 영역 */}
      <CommonNav />

      <div className={styles.page__contents}>
        <div className={styles.page__contents__introBox}>

            <div className={styles.wrapper}>
                <span className={styles.wrapper__title}>Discover the best photos </span> 
                <span className={styles.wrapper__desc}> photos Description </span>

                {/* 검색창 헤더 UI 영역 */}
                <CommonSearchBar />

            </div>   
        </div>
        
        <div className={styles.page__contents__imageBox}>
            {CARD_LIST}
        </div>

        {/* 공통 푸터 UI 영역 */}
        <CommonFooter />
        {open && <DetailDialog data={imgData} handleDialog={setOpen}/>}
      </div>
    </div>
  )
}

export default index
