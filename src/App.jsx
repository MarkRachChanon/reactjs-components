import React from 'react'
import products from './data/products'
import ProductCard from './components/ProductCard'

const App = () => {
  return (
    <div>
      {products.map((prd) => (
        <ProductCard
          key={prd.id}
          title={prd.title}
          price={prd.price}
          inStock={prd.inStock}
        />
      ))}
    </div>
  )
}

export default App