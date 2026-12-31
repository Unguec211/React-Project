import { Link } from "react-router";

const highlights = [
    {
        number: "01",
        title: "Authenticity, always",
        description: "Every pair is carefully checked, so you can shop with confidence.",
    },
    {
        number: "02",
        title: "Picked with purpose",
        description: "A considered collection of everyday icons and hard-to-miss finds.",
    },
    {
        number: "03",
        title: "Made for your city",
        description: "Local care and reliable delivery, right here in Kampala.",
    },
];

function Home() {
    return (
        <div>
            <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1fr_0.95fr] md:gap-16 md:py-20">
                <div className="max-w-xl">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#64745c]">Your next pair is here</p>
                    <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#17211c] sm:text-5xl lg:text-6xl">
                        Find your fit.<br />
                        <span className="text-[#718344]">Find your stride.</span>
                    </h1>
                    <p className="mt-6 max-w-lg text-base leading-7 text-[#59625b] sm:text-lg">
                        Good sneakers take you places. Shop a thoughtful collection of authentic kicks, chosen for comfort, character, and everyday life.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link className="rounded-full bg-[#17211c] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#344638]" to="/products">
                            Shop the collection <span aria-hidden="true">→</span>
                        </Link>
                        <Link className="px-3 py-3 text-sm font-semibold text-[#354338] underline decoration-[#9aac7e] underline-offset-4 hover:text-[#718344]" to="/about">
                            Get to know us
                        </Link>
                    </div>
                    <div className="mt-10 flex items-center gap-3 text-sm text-[#59625b]">
                        <span className="flex -space-x-2" aria-hidden="true">
                            <span className="grid size-8 place-items-center rounded-full border-2 border-[#f7f8f5] bg-[#d7bea8] text-xs">✦</span>
                            <span className="grid size-8 place-items-center rounded-full border-2 border-[#f7f8f5] bg-[#c9f36a] text-xs">✓</span>
                            <span className="grid size-8 place-items-center rounded-full border-2 border-[#f7f8f5] bg-[#c7d4cb] text-xs">★</span>
                        </span>
                        <span><strong className="text-[#17211c]">Kampala born.</strong> Community approved.</span>
                    </div>
                </div>
                <div className="relative mx-auto w-full max-w-xl">
                    <div className="absolute -right-2 -top-3 h-24 w-24 rounded-full bg-[#dcefba] sm:-right-4 sm:-top-5 sm:h-32 sm:w-32" aria-hidden="true" />
                    <img
                        className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_-35px_rgba(23,33,28,0.5)]"
                        src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1100&q=85"
                        alt="Classic white sneakers ready for the city"
                    />
                    <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 shadow-lg sm:-left-5 sm:px-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718344]">Step out, your way</p>
                        <p className="mt-1 text-sm font-medium text-[#17211c]">A little more you in every step.</p>
                    </div>
                </div>
            </section>

            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                    <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718344]">The Sole District difference</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#17211c] sm:text-4xl">Good shoes. No guesswork.</h2>
                        </div>
                        <p className="max-w-md text-sm leading-6 text-[#68716a]">From the first browse to the first wear, we make finding a pair you love feel easy.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {highlights.map((item) => (
                            <article className="rounded-2xl border border-[#e5e9e1] bg-[#fbfcfa] p-6 sm:p-7" key={item.number}>
                                <span className="text-xs font-bold tracking-[0.15em] text-[#849476]">{item.number}</span>
                                <h3 className="mt-6 text-xl font-semibold text-[#17211c]">{item.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-[#68716a]">{item.description}</p>
                            </article>
                        ))}
                    </div>
                    <div className="mt-10 text-center">
                        <Link className="text-sm font-semibold text-[#354338] underline decoration-[#9aac7e] underline-offset-4 hover:text-[#718344]" to="/products">
                            See what’s in store <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
