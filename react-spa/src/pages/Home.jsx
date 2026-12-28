import { Link } from "react-router";
function Home(){
    return (
        <>
            <section className="flex gap-4 justify-center items-center">
                    <div className="flex gap-2 flex-col">
                    <h1 className="font-bold text-4xl text-slate-800">
                        Manage Your Business Better With RAPP
                    </h1>
                    <p>
                        Discover 100% authentic, curated, sneakers
                        from the world's top brands delivered 
                        straight to your doorstep.
                    </p>
                    <Link to="/products" className="bg-slate-900 text-center p-2 text-white rounded-xl hover:bg-yellow-200">Explore Products</Link>
                    </div>
                    <img className="w-48" src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
            </section>
            <section className="mt-12">
                <h2 className="uppercase text-xs font-bold text-orange-400 mb-4">Why Shop With Us?</h2>
            <div className="grid grid-cols-2 gap-2">
                <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-slate-900 p-6 shadow-lg text-white">
                    <div>
                        <h3 className="text-2xl font-semibold text-white">100% Authenticity Guaranteed</h3>
                        <p className="mt-1 text-sm text-white/90">Every pair is thoroughly inspected and verified by our team before it ships.</p>
                    </div>
                </div>

                <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-slate-900 p-6 shadow-lg text-white">
                    <div>
                        <h3 className="text-2xl font-semibold text-white">Fast, Reliable Shipping</h3>
                        <p className="mt-1 text-sm text-white/90">Get your new pair quickly with secure, trackable delivery.</p>
                    </div>
                </div>

                <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-slate-900 p-6 shadow-lg text-white">
                    <div>
                        <h3 className="text-2xl font-semibold text-white">Curated Selection</h3>
                        <p className="mt-1 text-sm text-white/90">Discover quality sneakers selected from the world's top brands.</p>
                    </div>
                </div>

                <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-slate-900 p-6 shadow-lg text-white">
                    <div>
                        <h3 className="text-2xl font-semibold text-white">Dedicated Customer Support</h3>
                        <p className="mt-1 text-sm text-white/90">Our team is here to help with every step of your shopping experience.</p>
                    </div>
                </div>
            </div>
            </section>
        </>

    );
}
export default Home;


