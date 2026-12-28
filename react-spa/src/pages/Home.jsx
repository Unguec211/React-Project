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
                    <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
                    <img className="size-12 shrink-0" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv5wS1JN4k5tLZ5vYUIv2jq6eKjoOiSNjcma4WFGcBrA&s=10" alt="ChitChat Logo" />
                    <div>
                    <div className="text-xl font-medium text-black dark:text-white">100% Authenticity Guaranteed</div>
                    <p className="text-gray-500 dark:text-gray-400">Every pair is thoroughly inspected and verified by our team before it ships.</p>
                    </div>
                    </div>
                </div>
            </section>
        </>

    );
}
export default Home;


