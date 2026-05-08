
import ProductCard from "./productCard";
function Product(){
  const products =     [{ "id": 25,
    "title": "Stylish Red & Silver Over-Ear Headphones",
    "price": 39,
    "description": "Immerse yourself in superior sound quality with these sleek red and silver over-ear headphones. Designed for comfort and style, the headphones feature cushioned ear cups, an adjustable padded headband, and a detachable red cable for easy storage and portability. Perfect for music lovers and audiophiles who value both appearance and audio fidelity.",
    
    "images": 
      "https://i.imgur.com/YaSqa06.jpeg",
      
  },
  {
    "id": 26,
    "title": "Sleek Mirror Finish Phone Case",
    "price": 27,
    "description": "Enhance your smartphone's look with this ultra-sleek mirror finish phone case. Designed to offer style with protection, the case features a reflective surface that adds a touch of elegance while keeping your device safe from scratches and impacts. Perfect for those who love a minimalist and modern aesthetic.",
    
    "images": 
      "https://i.imgur.com/yb9UQKL.jpeg",
      
  },
  {
    "id": 27,
    "title": "Sleek Smartwatch with Vibrant Display",
    "price": 16,
    "description": "Experience modern timekeeping with our high-tech smartwatch, featuring a vivid touch screen display, customizable watch faces, and a comfortable blue silicone strap. This smartwatch keeps you connected with notifications and fitness tracking while showcasing exceptional style and versatility.",
    
   
    "images": 
      "https://i.imgur.com/LGk9Jn2.jpeg",
     
  },
  {
    "id": 28,
    "title": "Sleek Modern Leather Sofa",
    "price": 53,
    "description": "Enhance the elegance of your living space with our Sleek Modern Leather Sofa. Designed with a minimalist aesthetic, it features clean lines and a luxurious leather finish. The robust metal legs provide stability and support, while the plush cushions ensure comfort. Perfect for contemporary homes or office waiting areas, this sofa is a statement piece that combines style with practicality.",
    
    "images": 
      "https://i.imgur.com/Qphac99.jpeg",
     
  },
  {
    "id": 29,
    "title": "Mid-Century Modern Wooden Dining Table",
    "price": 24,
    "description": "Elevate your dining room with this sleek Mid-Century Modern dining table, featuring an elegant walnut finish and tapered legs for a timeless aesthetic. Its sturdy wood construction and minimalist design make it a versatile piece that fits with a variety of decor styles. Perfect for intimate dinners or as a stylish spot for your morning coffee.",
    
    "images": 
      "https://i.imgur.com/DMQHGA0.jpeg",
      
  },
  {
    "id": 30,
    "title": "Elegant Golden-Base Stone Top Dining Table",
    "price": 66,
    "description": "Elevate your dining space with this luxurious table, featuring a sturdy golden metal base with an intricate rod design that provides both stability and chic elegance. The smooth stone top in a sleek round shape offers a robust surface for your dining pleasure. Perfect for both everyday meals and special occasions, this table easily complements any modern or glam decor.",
    
    "images": 
      "https://i.imgur.com/NWIJKUj.jpeg",
  },
  {
    "id": 31,
    "title": "Modern Elegance Teal Armchair",
    "price": 25,
    "description": "Elevate your living space with this beautifully crafted armchair, featuring a sleek wooden frame that complements its vibrant teal upholstery. Ideal for adding a pop of color and contemporary style to any room, this chair provides both superb comfort and sophisticated design. Perfect for reading, relaxing, or creating a cozy conversation nook.",
    
    "images": 
      "https://i.imgur.com/6wkyyIN.jpeg",
      
  },
  {
    "id": 32,
    "title": "Elegant Solid Wood Dining Table",
    "price": 67,
    "description": "Enhance your dining space with this sleek, contemporary dining table, crafted from high-quality solid wood with a warm finish. Its sturdy construction and minimalist design make it a perfect addition for any home looking for a touch of elegance. Accommodates up to six guests comfortably and includes a striking fruit bowl centerpiece. The overhead lighting is not included.",
    
    "images": 
      "https://i.imgur.com/4lTaHfF.jpeg",
      
  },
  {
    "id": 33,
    "title": "Modern Minimalist Workstation Setup",
    "price": 49,
    "description": "Elevate your home office with our Modern Minimalist Workstation Setup, featuring a sleek wooden desk topped with an elegant computer, stylish adjustable wooden desk lamp, and complimentary accessories for a clean, productive workspace. This setup is perfect for professionals seeking a contemporary look that combines functionality with design.",
    
    "images": 
      "https://i.imgur.com/3oXNBst.jpeg",
  
  },
  {
    "id": 34,
    "title": "Modern Ergonomic Office Chair",
    "price": 71,
    "description": "Elevate your office space with this sleek and comfortable Modern Ergonomic Office Chair. Designed to provide optimal support throughout the workday, it features an adjustable height mechanism, smooth-rolling casters for easy mobility, and a cushioned seat for extended comfort. The clean lines and minimalist white design make it a versatile addition to any contemporary workspace.",
    
    "images": 
      "https://i.imgur.com/3dU0m72.jpeg",
      
  }
  
]
 return (
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-7">
     {products.map((product) => (
       <ProductCard key={product.id} 
       product={product}
       />
      ))}
     
      
     
    </div>
  );

}
export default Product



     
