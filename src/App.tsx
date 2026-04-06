import React from 'react';



import './App.css';

import PhotoNB from './assets/models/model1.jpg'; 
import PhotoCouleur from './assets/models/model2.jpg';
import Photo1 from './assets/models/model3.jpg'; 
import Photo2 from './assets/models/model4.jpg'; 



const Home: React.FC = () => {
  

  
  return (
    
    <div className="home-container">
      

      
      <div className="main-content"> 
        <section className="hero-section section-1">
        <div className="ligne1">Chistmas Sale</div>
        <div className="ligne2">Up to 75% OFF</div>

          
          <div className="photos-container">
            

            <div className="image-wrapper">
              
              <img src={PhotoNB} alt="Fashion Black and White" className="fashion-img" />
              <span className="image-label">Elegent</span>
            </div>

            <div className="image-wrapper">
               <img src={PhotoCouleur} alt="Fashion Color" className="fashion-img" />
               <span className="image-label">Party</span>
            </div>
          </div>
             
        </section>
        <section className="hero-section section-2">
          <div className='photos-container'>
              <div className="image-wrapper">

                  <img src={Photo2} className="fashion-img img-left" alt="Model 4" />
                  <span className="image-label">Casual</span>
              </div>
              <div className="image-wrapper">

                  <img src={Photo1} className="fashion-img img-right" alt="Model 3" />
                  <span className="image-label">Trendy</span>
              </div>
          </div>
        </section>
      
      </div>

     
      


    

    </div>
  );
};

export default Home;