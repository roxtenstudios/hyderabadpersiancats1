const fs = require('fs');

const categoriesList = [
  { id: 'dog', name: 'Dog', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 'cat', name: 'Cat', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 'pet-parent', name: 'Pet parent', image: 'https://images.unsplash.com/photo-1581888227599-779811939961?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 'fish', name: 'Fish', image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 'rabbit', name: 'Rabbit', image: 'https://images.unsplash.com/photo-1585110396000-c9fd4e4e5088?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 'bird', name: 'Birds', image: 'https://images.unsplash.com/photo-1552728089-5710d3361099?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
];

const dogImages = [
  'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400',
  'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400',
  'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400',
  'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400'
];
const catImages = [
  'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400',
  'https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=400',
  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400',
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'
];
const otherImages = [
  'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400',
  'https://images.unsplash.com/photo-1552728089-5710d3361099?w=400',
  'https://images.unsplash.com/photo-1585110396000-c9fd4e4e5088?w=400',
  'https://images.unsplash.com/photo-1581888227599-779811939961?w=400'
];

const getImg = (cat, idx) => {
  if (cat === 'dog') return dogImages[idx % dogImages.length];
  if (cat === 'cat') return catImages[idx % catImages.length];
  return otherImages[idx % otherImages.length];
};

const subCategories = [
  { name: 'Dry Food', typeLabel: 'food', prefix: 'Premium Dry Kibble' },
  { name: 'Wet Food', typeLabel: 'food', prefix: 'Gourmet Wet Chunks' },
  { name: 'Treats', typeLabel: 'food', prefix: 'Tasty Training Treats' },
  { name: 'Prescription diet', typeLabel: 'food', prefix: 'Vet Diet' },
  { name: 'Toys', typeLabel: 'toys', prefix: 'Interactive Toy' },
  { name: 'Collars', typeLabel: 'accessories', prefix: 'Comfort Collar' },
  { name: 'Beds', typeLabel: 'accessories', prefix: 'Orthopedic Bed' },
  { name: 'Clothes', typeLabel: 'accessories', prefix: 'Cozy Jacket' },
  { name: 'Summer wear', typeLabel: 'accessories', prefix: 'Summer Tank Top' },
  { name: 'Pharmacy', typeLabel: 'healthcare', prefix: 'Health Care Kit' },
  { name: 'Flea', typeLabel: 'grooming', prefix: 'Flea & Tick Defense' },
  { name: 'Supplements', typeLabel: 'grooming', prefix: 'Health Supplement' },
  { name: 'Grooming', typeLabel: 'grooming', prefix: 'Shedding Brush' },
  { name: 'Litter', typeLabel: 'accessories', prefix: 'Premium Litter' },
];

let products = [];
let idCounter = 1;

categoriesList.forEach(c => {
  const numItems = (c.id === 'dog' || c.id === 'cat') ? 5 : 2;
  
  subCategories.forEach((sub, sIdx) => {
    // only give Litter to cats, but doesn't hurt to give it to others for now. 
    for (let i = 0; i < numItems; i++) {
      const badge = i === 0 ? 'Bestseller' : (i === 1 ? 'Trending' : '');
      
      products.push({
        id: idCounter.toString(),
        title: `${sub.prefix} for ${c.name} - Variant ${i + 1}`,
        price: Math.floor(Math.random() * 1500) + 199,
        originalPrice: Math.floor(Math.random() * 2000) + 1699,
        category: c.id,
        type: sub.typeLabel, 
        subCategory: sub.name, 
        image: getImg(c.id, idCounter),
        images: [getImg(c.id, idCounter)],
        rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
        reviews: Math.floor(Math.random() * 500) + 10,
        badge: badge,
        description: `High quality ${sub.name.toLowerCase()} specially crafted for your ${c.name.toLowerCase()}.`
      });
      idCounter++;
    }
  });
});

const content = `export const categories = ${JSON.stringify(categoriesList, null, 2)};\n\nexport const products = ${JSON.stringify(products, null, 2)};\n\nexport const getFeaturedProducts = () => products.slice(0, 8);\nexport const getProductById = (id) => products.find(p => p.id === id);\nexport const getProductsByCategory = (category) => {\n  if (!category || category === 'all') return products;\n  return products.filter(p => p.category === category);\n};\n`;

fs.writeFileSync('src/data/mockData.js', content, 'utf8');
console.log('Generated mockData.js with ' + products.length + ' products.');
