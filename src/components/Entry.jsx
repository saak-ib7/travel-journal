export default function Entry(props) {
    return (
        <article className="journal-entry">
            <div className="main-image-container">
                <img className="main-image" src={props.img.src} alt={props.img.alt} />
            </div>
            
            <div className="info-container">
                
               
                <div className="location">
                    <img className="marker-image" src="/src/assets/marker.png" alt="" />
                    <span className="country">{props.country}</span>
                    <a href={props.googleMapsLink}>view on google map</a>
                </div>
                
               
               
                <h2 className="location-name">{props.title}</h2>
                <p className="dates">{props.dates}</p>
                <p className="text">{props.text}</p>
           
            </div>
        </article>
    )
}