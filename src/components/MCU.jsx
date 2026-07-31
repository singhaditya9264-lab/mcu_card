 import mcu from "../api/mcu.json";
 
 
 
 const McuSeries=()=>{
  return(
  <ul  className="series-grid" >
    {mcu.map((curElem) => (
        
    <li key={curElem.id}   className="series-card">
        
    <div >
      <img src={curElem.img_url}
          alt={curElem.name}
          height="50%"
          width="100%" />
    </div >
    <div className="series-content">
    <h1>{curElem.name}</h1>
    <h3>IMD Rating:<span className={`rating ${curElem.rating>=7.5 ? "super_hit":"flop"}`}>{curElem.rating}</span></h3>
    <h3>Genre:{curElem.genre}</h3>
    <p><h2>Summary:</h2>{curElem.description}</p>
    <p>Cast:{curElem.cast}</p>
     <a href={curElem.watch_url} target="_blank" rel="noopener noreferrer">
     <button class="watch-btn"><h1>Watch Now</h1></button>
</a>
</div>
    </li>
        )) };
    
    
    </ul>
 )
};
export  default McuSeries
