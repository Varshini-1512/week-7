function Product(props) {
    let {productId,name,price,brand,description,image} = props.product;
    return (
        <div className="bg-amber-200 m-4 sm:m-6 md:m-7 rounded-2xl p-3 w-full sm:w-70 md:w-80 inline-block shadow-2xl text-center">
            <img className="mt-3 w-full h-40 object-contain" src={image} alt={name} />
            <h1 className="font-bold">{name}</h1>
            <p className="text-2xl font-semibold">Price: ${price}</p>
            <p className="font-bold">Brand: {brand}</p>
            <p>{description}</p>
        </div>
    )
}
export default Product;