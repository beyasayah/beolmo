import React from 'react';
import './AIStylist.css';
import wardrobeBg from '../assets/Home/wardrobehome.jpg'; 
import topImg from '../assets/items/top.png';
import skirtImg from '../assets/items/skirt.png';
import bottesImg from '../assets/items/bottes.png';
import collierImg from '../assets/items/collier.png';
import bouclesImg from '../assets/items/boucles.png';
import bagImg from '../assets/items/handbag.png';
import ButtonImg from '../assets/heartbutton.png';



const AIStylist: React.FC = () => {
  

  

  

  return (
    <section 
      className="ai-stylist-container" 
      style={{ backgroundImage: `url(${wardrobeBg})` }}
      >
      


      {/* =================  Wardrobe Panel ================= */}

      <div className="stylist-panel">
        <div className="panel-header">
          <h2 className="panel-title">Your Wardrobe</h2>
        </div>

        <div className="panel-content">
          <div className="upload-zone">
            <p className="upload-text">
              Drag & Drop or Upload Your Clothes
            </p>
            <button
              className="upload-btn">
              Upload Item
            </button>
          </div>

          <div className="wardrobe-gallery">
            <div className="box">
              <img src={topImg} alt="Pull"/>
              </div> 
            <div className="box">
              <img src={skirtImg} alt="skirt"/>
              </div> 
            <div className="box">
                <img src={bottesImg} alt="bottes"/>
                </div> 
            <div className="box">
              <img src={bouclesImg} alt=""/>
            </div>
            <div className="box">
              <img src={collierImg} alt=""/>
            </div>
            <div className="box">
              <img src={bagImg} alt=""/>
            </div>
            
              
          
          </div>
        </div>
      </div> 

      {/* ================= Analysing Panel ================= */}

      <div className="stylist-panel central">
        <div className="panel-header">
          <h2 className="panel-title">Analysing Style</h2>
        </div>

        <div className="scan-container">
          <div className="scanner-circle">
             {/* Background Glows */}
            <div className="portal-glow"></div>
        
        {/* Decorative Rings */}
           <div className="ring ring-outer"></div>
           <div className="ring ring-segmented"></div>
           <div className="ring ring-inner"></div>
        
        {/* The Horizontal Flare Line */}
           <div className="scan-line"></div>
    
        <div className="clothing-items">
                 <div className="clothing-item sweater">
                    <img src={topImg} alt="Sweater" />
                 </div>
                 <div className="clothing-item skirt">
                    <img src={skirtImg} alt="Skirt" />
                 </div>
                 <div className="clothing-item shoes">
                      <img src={bottesImg} alt="Shoes" />
                 </div>
                 <div className="clothing-item bag">
                      <img src={bagImg} alt="bag" />
                 </div>
                 <div className="clothing-item collier">
                      <img src={collierImg} alt= "collier" />
                 </div>
                 <div className="clothing-item boucles">
                      <img src={bouclesImg} alt="boucles" />
                 </div>
             </div>
    
        <div className="sparkles">
               <div className="sparkle1"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
               <div className="sparkle"></div>
        </div>
    </div>
    </div>
          {/* ================= Generate Button ================= */}
          

    
        <div className="button-container">
               <button className="heart-button">
    
                 <img src={ButtonImg} alt="Bouton Coeur" className="heart-image" />
                 <div className="heart-content">
                     <span className="heart-text">Generate Outfit</span>
      
      
                  </div>
               </button>
           </div> 

    </div>

      {/* ================= AI Suggestion Panel ================= */}
      
      <div className="stylist-panel">
        <div className="panel-header">
          <h2 className="panel-title">AI Suggestion</h2>
        </div>

        <div className="panel-content">
            
            
          
        </div>
      </div>
    </section>
  );
};

export default AIStylist;
