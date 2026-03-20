const ProductList = ({ products, setProducts }) => {

    const handleDelete = (id) => {
        const updated = products.filter((item) => item.id !== id);
        setProducts(updated);
    };

    return (
        <div className="list">
            {products.length === 0 ? (
                <p>No Products Added</p>
            ) : (
                products.map((item) => (
                    <div className="card" key={item.id}>
                        <h3>{item.name}</h3>
                        <p>₹{item.price}</p>
                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                    </div>
                ))
            )}
        </div>
    );
};

export default ProductList;