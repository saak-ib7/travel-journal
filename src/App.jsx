import Header from "./components/Header"
import Entry from "./components/Entry"
import daja from "./daja"



const dataElements =  daja.map(
          (entry) => {
            return(
                <Entry
                  key={entry.id}
                  img={entry.img}
                  title={entry.title}
                  country={entry.country}
                  googleMapsLink={entry.googleMapsLink}
                  dates={entry.dates}
                  text={entry.text}    
                />
            )
          }
        )


export default function App() {
  return (
    <div className="flex">
      <Header />
      <div className="main-container">
          {dataElements}
      </div>
    </div>
  )
}