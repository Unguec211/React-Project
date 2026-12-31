const products = [
    {
        id: "court-classic",
        name: "Court Classic",
        category: "Everyday essential",
        price: 120000,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80",
        alt: "White low-top sneakers",
    },
    {
        id: "retro-runner",
        name: "Retro Runner",
        category: "Light on your feet",
        price: 75000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
        alt: "Red running sneaker",
    },
    {
        id: "street-high",
        name: "Street High",
        category: "Made to stand out",
        price: 70000,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
        alt: "Modern high-top sneaker",
    },
    {
        id: "daily-step",
        name: "Daily Step",
        category: "Your everyday pair",
        price: 90000,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=80",
        alt: "Neutral-toned sneaker",
    },
];

function Products() {
    return (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718344]">The collection</p>
                    <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#17211c] sm:text-5xl">Find your next pair.</h1>
                </div>
                <p className="max-w-md text-sm leading-6 text-[#68716a]">A handpicked lineup of everyday staples and statement-makers. All prices shown in Ugandan shillings.</p>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <article key={product.id} className="group overflow-hidden rounded-2xl border border-[#e5e9e1] bg-white">
                        <div className="overflow-hidden bg-[#eff1ed]">
                            <img
                                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                                src={product.image}
                                alt={product.alt}
                                loading="lazy"
                            />
                        </div>
                        <div className="p-5">
                            <p className="text-xs font-medium text-[#718344]">{product.category}</p>
                            <div className="mt-2 flex items-start justify-between gap-3">
                                <h2 className="font-semibold text-[#17211c]">{product.name}</h2>
                                <p className="shrink-0 text-sm font-semibold text-[#354338]">UGX {product.price.toLocaleString("en-UG")}</p>
                            </div>
                            <p className="mt-3 text-xs text-[#818a82]">Authenticity checked · Kampala</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Products;
