// import { useEffect, useState } from "react";
// import Banner from "../components/Banner"
// import LegalGrid from "./LegalGrid";
import SearchBar from "../components/SearchBar";
import MainHero from "../components/MainHero";
import JuristeVirtuel from "../components/JuristeVirtuel";
import Banner from "../components/Banner"

// import { useEffect, useState } from "react";
// import Products from "../components/Products";
// import { getItems } from "../utils/hook";
// import axios from "axios";

const Accueil = () => {
  // const [products, setProducts] = useState([]);
  // const [loading, setLoading] = useState(true);

  // async function getData() {
  //   try {
  //     // const response = await axios.get(
  //     //   "https://fakestoreapiserver.reactbd.com/products"
  //     // );

  //     // setProducts(response.data);

  //     const response = await getItems();
  //     setTimeout(() => {
  //       setProducts(response);!
  //       setLoading(false);
  //     }, 2000);
  //   } catch (error) {
  //     alert(error);
  //   }
  // }
  // useEffect(() => {
  //   getData();
  // }, []);

  return (
    <div className='mt-[80px]   min-h-screen'>
       {/* <Banner />  */}
       <div className="pt-10 pb-20 bg-orange-100"> 
        <MainHero />
       </div>
     <JuristeVirtuel/>
     <Banner/>
      <SearchBar />
      
      {/* <Products products={products} loading={loading} /> */}
    </div>
  );
};

export default Accueil;
