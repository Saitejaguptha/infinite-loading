function Products({ productlist }) {
  const { title, description, category, images } = productlist;

  return (
    <div>
      <p>{title}</p>
      <p>{description}</p>
      <p>{category}</p>
      <img src={images[0]} alt="something in the imge" />
    </div>
  );
}

export default Products;
