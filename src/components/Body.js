import RestroCard from "./RestroCard";
import resObj from "../utils/mockData";
import { useState } from "react";
const Body = () => {
   // hooks
    const [listOfRestaurent, SetListOfRestaurent] = useState(resObj);
    const [searchText, setSearchText] = useState("");
    const [filterNewText, setFilterNewText] = useState(resObj);

  return(
    <div>
      <div className="search_box">
        <div>
         <input type = "text" className="search_name" value={searchText} onChange={(e) => {setSearchText(e.target.value)}}></input>
         <button onClick={() => {
          // get filtered restaurent and update UI
          const filteredText = listOfRestaurent.filter((res) => res.info.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()));
          setFilterNewText(filteredText);
         }}>Search</button>
        </div>
    
        <div className="Filter">
        <button className="filter_rating" onClick={() => {
            const filter = listOfRestaurent.filter((res) => res.info.avgRating > 4.6);
            SetListOfRestaurent(filter);
        }}>AvgRating</button>
        </div>
      </div>
    
      <div className='Restro-container'>
        {
          filterNewText.map((restaurent) => <RestroCard key={restaurent.info.id} resData={restaurent}/>)
        }
      </div>
    </div>
  )

}

export default Body;