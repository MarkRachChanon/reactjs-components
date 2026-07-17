import React from 'react'

const ProductCard = (props) => {
  return (
    <div>
        <h2>{props.title}</h2>
        <p>ราคา: {props.price} บาท</p>
        <p>{props.inStock ? 'มีสินค้า' : 'สินค้าหมด'}</p>
    </div>
  )
}

export default ProductCard