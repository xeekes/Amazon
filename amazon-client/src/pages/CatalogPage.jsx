import Catalog from "../components/Catalog/Catalog";

export default function HomePage() {

  return(  <div className={'container'}><Catalog batchSize={20} showMoreButton={true}></Catalog></div>)
  

}
