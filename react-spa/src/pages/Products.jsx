function Products(){
    const products = [
        {
            id: 1,
            name: "Business management",
            price: 250000,

        },
        {
            id: 1,
            name: "Inventory system",
            price: 350000,

        },
        {
            id: 3,
            name: "Booking system",
            price: 400000,
        },
        {
            id: 4,
            name: "iPhone",
            price: 900000,
        },
    ];
    return(
        <>
        <section>
            <h1>
                Our Products
            </h1>

            <div className="grid gap-4 grid-cols-2">
                {products.map((product) => (
                   <div key={product.id} className="rounded-sm bg-slate-50 p-6 shadow">
                        <h2 className="text-xl font-bold">
                            {product.name}
                            
                        </h2>
                        <p className="text-blue-600">
                            #{product.price.toLocaleString()}
                        </p>
                        <button className="rounded bg-slate-700 px-4 py-2 text-white">
                            View Products
                        </button>
                    
                   </div>

                ))}
              

            </div>
        </section>
        </>

    );
}
export default Products;