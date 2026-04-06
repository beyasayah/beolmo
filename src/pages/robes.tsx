
import './items.css';
import { Heart} from 'lucide-react';


const imageModules = import.meta.glob('../assets/robes/*.{png,jpg,jpeg,webp}', { eager: true });
// On précise à TypeScript que chaque module est un objet contenant une chaîne 'default'
const imageUrls = Object.values(imageModules).map((mod) => (mod as { default: string }).default);
const ItemsPage = () => {



const ItemsList = [
    { id: 1, name: "REF-001/PC", price: "1059$", img: imageUrls[0] },
    { id: 2, name: "ARC-92-DS", price: "949$", img: imageUrls[1] },
    { id: 3, name: "MODL-X1", price: "759$", img: imageUrls[2] },
    { id: 4, name: "N° 1.09", price: "390$", img: imageUrls[3] },
    { id: 5, name: "88-BLUE", price: "559$", img: imageUrls[4] },
    { id: 6, name: "MODL-X.08", price: "690$", img: imageUrls[5] },
    { id: 7, name: "DNM-06/BR", price: "729$", img: imageUrls[6] },
    { id: 8, name: "CUT.04/STD", price: "859$", img: imageUrls[7] },
    { id: 9, name: "N° 07/IVR", price: "549$", img: imageUrls[8] },
    { id: 10, name: "N° 08/IVR", price: "549$", img: imageUrls[9] },
    { id: 11, name: "N° 09/IVR", price: "849$", img: imageUrls[10] },
    { id: 12, name: "N° 10/IVR", price: "949$", img: imageUrls[11] },


  ];
  return (
    <div className="items-container">
      
      <div className="items-grid">
        {ItemsList.map(item => (
          <div key={item.id} className="item-card">
            <div className="item-image">
              <img src={item.img} alt={item.name} />
              

              <div className="quick-select">
                
                
                
                <p className="select-title">Sélectionne une taille</p>
                <div className="size-options">
                  <span >32</span>
                  <span>34</span>
                  <span>36</span>
                  <span className='size-selected'>38</span>
                  <span >40</span>
                </div>
                
                <p className="select-title">Sélectionne une longueur</p>
                <div className="length-options">
                  <span>Petite</span>
                  <span>Regular</span>
                  <span>Tall</span>
                </div>

                <button className="add-to-cart-final">Ajouter au panier</button>
              </div>


            </div>
            <div className="item-details">
  <h3 className="item-name">{item.name}</h3>
  
  <div className="item-actions">
    <p className="item-price">{item.price}</p>
    
    <div className="icon-group">
      {/* Tu peux remplacer les textes par des balises <img> ou des icônes Lucide/FontAwesome */}
      <button className="wishlist-btn"><Heart size={20} strokeWidth={1.5} /></button>
    </div>
  </div>
  {/* Rendu conditionnel du Quick Select */}
              
            



</div>
          </div>
        ))}
      </div> {/*ferme jeans-grid*/}
    </div>
  );
};

export default ItemsPage;