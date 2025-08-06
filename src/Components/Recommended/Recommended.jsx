import React, { useState, useEffect } from 'react'
import './Recommended.css'
import thumbnail1 from '../../assets/thumbnail1.png'
import {API_KEY, value_converter} from '../../data'
import moment from 'moment'
import { Link } from 'react-router-dom'

const Recommended = ({categoryId}) => {

    const [apiData, setApiData] = useState([]);

    const fetchRecommendedData = async () => {
        const relatedData_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=47&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`;
        await fetch(relatedData_url).then(res=>res.json()).then(data=>setApiData(data.items));
    }

    //to run the fetchRecommendedData function
    useEffect(() => {
        fetchRecommendedData();
    }, []);

  return (

    // Recommended videos section 

    <div className='recommended'>
        {apiData.map((item, index) => {
            return (
                <Link to={`/video/${item.snippet.categoryId}/${item.id}`} key={index} className="side-video-list">
                    <img src={item.snippet.thumbnails.medium.url} alt="" />
                    <div className="vid-info">
                        <h4>{item.snippet.title}</h4>
                        <p>{item.snippet.channelTitle}</p>
                        <p>{value_converter(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
                    </div>
                </Link>
            )
        })}
    </div>
  )
}

export default Recommended