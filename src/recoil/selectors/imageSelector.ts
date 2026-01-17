
import axios from 'axios'

import { selector } from 'recoil'
import { searchState } from '../atoms/searchState'
import { pageState } from '../atoms/pageState'

const API_URL = 'https://api.unsplash.com/search/photos'
const API_KEY = 'C4gkleXdWg959prfE5XQUS81UTblWb_P-acYTRFVxc4'
const PER_PAGE = 20

export const imageData = selector({
    key: 'imageData',
    get: async ({get}) => {

        console.log('imageData selector called');

        const searchValue = get(searchState) 
        const pageValue = get(pageState)

        try {
            // const res = await axios.get(API_URL, {
            //     params: { query: searchValue, page: pageValue, per_page: PER_PAGE },
            //     headers: { Authorization: `Client-ID ${API_KEY}` }
            // });

            const res = await axios.get(`${API_URL}?query=${searchValue}&client_id=${API_KEY}&page=${pageValue}&per_page=${PER_PAGE}`)

            console.log(res);

            return res;
        } catch (error) {
            console.error(error)
            return []
        }
    },
})