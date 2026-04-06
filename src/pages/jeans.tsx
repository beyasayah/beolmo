import React, { useEffect, useState } from 'react';
import { productAPI } from '../services/api';

// Define a type for your product (optional but helps with TypeScript)
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryName: string;
}

const JeansPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Call the API when the component mounts
    productAPI.getProductsByCategory(1) // 1 = jeans category ID
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setLoading(false);
      });
  }, []); // empty dependency array = run once

  // Show loading message
  if (loading) return <div>Loading jeans...</div>;

  // Show error message if any
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  // If no products, show a message
  if (products.length === 0) return <div>No jeans found.</div>;

  // Render the products
  return (
    <div style={{ padding: '20px' }}>
      <h1>Jeans Collection</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
            <img 
              src={product.imageUrl || 'https://via.placeholder.com/200'} 
              alt={product.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p><strong>${product.price.toFixed(2)}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JeansPage;

/*
import './items.css';
import { Heart} from 'lucide-react';


const imageModules = import.meta.glob('../assets/jeans/*.{png,jpg,jpeg,webp}', { eager: true });
// On précise à TypeScript que chaque module est un objet contenant une chaîne 'default'
const imageUrls = Object.values(imageModules).map((mod) => (mod as { default: string }).default);
const ItemsPage = () => {



const ItemsList = [
    { id: 1, name: "REF-001/PC", price: "459$", img: imageUrls[0] },
    { id: 2, name: "ARC-92-DS", price: "590$", img: imageUrls[1] },
    { id: 3, name: "MODL-X1", price: "759$", img: imageUrls[2] },
    { id: 4, name: "N° 1.09", price: "1090$", img: imageUrls[3] },
    { id: 5, name: "88-BLUE", price: "559$", img: imageUrls[4] },
    { id: 6, name: "MODL-X.08", price: "690$", img: imageUrls[5] },
    { id: 7, name: "DNM-06/BR", price: "429$", img: imageUrls[6] },
    { id: 8, name: "CUT.04/STD", price: "459$", img: imageUrls[7] },
    { id: 9, name: "N° 07/IVR", price: "549$", img: imageUrls[8] },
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
    
      {/* Tu peux remplacer les textes par des balises <img> ou des icônes Lucide/FontAwesome *//*}
      /*
      <button className="wishlist-btn"><Heart size={20} strokeWidth={1.5} /></button>
    </div>
  </div>
  {/* Rendu conditionnel du Quick Select *//*}
              
            

/*

</div>
          </div>
        ))}
      </div> {/*ferme jeans-grid*/
    /*}
    </div>
  );
};
/*
export default ItemsPage;*/