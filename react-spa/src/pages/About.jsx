import { Link } from "react-router";

const values = [
    ["Trust", "Authenticity is our starting point. We inspect every pair before it reaches you."],
    ["Good taste", "We choose pairs for their design, comfort, and place in sneaker culture."],
    ["Community", "We’re building a local destination for everyone who loves a great pair."],
];

function About() {
    return (
        <div>
            <section className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718344]">Our story</p>
                <div className="mt-4 grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-end md:gap-16">
                    <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#17211c] sm:text-5xl">
                        More than a sneaker shop. A place to find your people.
                    </h1>
                    <p className="max-w-xl text-base leading-7 text-[#59625b]">
                        Sole District started with a simple idea: finding a pair you love should feel just as good as wearing it.
                    </p>
                </div>
                <div className="mt-10 overflow-hidden rounded-[2rem] bg-[#dfe8d8]">
                    <img
                        className="aspect-[16/8] max-h-[520px] w-full object-cover"
                        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1600&q=85"
                        alt="A person wearing sneakers while exploring the city"
                    />
                </div>
            </section>

            <section className="bg-white">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718344]">Kampala, since 2023</p>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#17211c] sm:text-4xl">Built around the love of a good pair.</h2>
                    </div>
                    <div className="space-y-5 text-base leading-7 text-[#59625b]">
                        <p>
                            Founded in Kampala, Uganda, Sole District grew from a familiar frustration: finding authentic sneakers without the endless searching or the uncertainty. We wanted to create a place where sneaker fans and first-time buyers could both feel at home.
                        </p>
                        <p>
                            Today, we bring together everyday essentials and standout styles, with each pair selected for quality, comfort, and character. We believe great style doesn’t need to be complicated — it starts with the pair that feels right for you.
                        </p>
                        <p className="font-medium text-[#354338]">That’s what we’re here for. Lace up with confidence.</p>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
                <div className="max-w-xl">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718344]">What we stand for</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#17211c] sm:text-4xl">A better kind of sneaker run.</h2>
                </div>
                <div className="mt-9 grid gap-4 sm:grid-cols-3">
                    {values.map(([title, description], index) => (
                        <article key={title} className="rounded-2xl border border-[#e5e9e1] bg-white p-6 sm:p-7">
                            <span className="grid size-10 place-items-center rounded-full bg-[#eaf4db] text-sm font-bold text-[#53653b]">0{index + 1}</span>
                            <h3 className="mt-5 text-xl font-semibold text-[#17211c]">{title}</h3>
                            <p className="mt-3 text-sm leading-6 text-[#68716a]">{description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mx-5 mb-14 rounded-[2rem] bg-[#17211c] px-6 py-10 text-center text-white sm:mx-8 sm:mb-20 sm:px-10 sm:py-14">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to find your pair?</h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/65">Explore a collection picked for every kind of day and every kind of stride.</p>
                <Link className="mt-7 inline-flex rounded-full bg-[#c9f36a] px-7 py-3.5 text-sm font-semibold text-[#17211c] transition-colors hover:bg-white" to="/products">
                    Explore the collection <span className="ml-2" aria-hidden="true">→</span>
                </Link>
            </section>
        </div>
    );
}

export default About;
