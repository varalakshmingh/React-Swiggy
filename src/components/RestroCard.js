import { CDN_URL } from "../utils/constants";
const RestroCard = (props) =>{
  const {resData} = props;
  return (
    <div className='Res-card' style = {{background:"#f0f0f0"}}>
      <img className = "res-logo" alt ="Meghana Biryani" src = {CDN_URL + resData.info.cloudinaryImageId}></img>
      <h3>{resData.info.name}</h3>
      <h4>{resData.info.cuisines.join(", ")}</h4>
      <h3>{resData.info.avgRating}</h3>
      <h4>{resData.info.deliveryTime}</h4>
    </div>
  )
}

export default RestroCard;