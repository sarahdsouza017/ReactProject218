import React, { useEffect, useState } from 'react'

function ProductList() {
  const[products,setProducts]=useState([]);
  const[search,setSearch]=useState('');
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then(res=>res.json())
    .then(data=>setProducts(data));
  },[])

  const filteredProducts=products.filter(item=>item.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2>Our Products</h2>
      <input type="text" placeholder='SearchProducts' onChange={(e)=>setSearch(e.target.value)} />
      {filteredProducts.map(item=>(
        <div key={item.id}>
          <h3>{item.title}</h3>
          <img src={item.image} width="100" alt={item.title}/>
          <p>Price: Rs{item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductList