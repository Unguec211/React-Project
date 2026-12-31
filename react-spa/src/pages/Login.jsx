import { useState } from "react";
import { Link } from "react-router";

function Login() {
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        setMessage("This demo sign-in form isn’t connected to an account service yet.");
    }

    return (
        <section className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2 md:gap-16">
            <div className="hidden overflow-hidden rounded-[2rem] bg-[#dfe8d8] md:block">
                <img
                    className="h-[560px] w-full object-cover"
                    src="https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1100&q=85"
                    alt="A close-up of classic sneakers"
                />
            </div>
            <div className="mx-auto w-full max-w-md">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718344]">Welcome back</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#17211c] sm:text-4xl">Sign in to your account</h1>
                <p className="mt-3 text-sm leading-6 text-[#68716a]">Good to have you back. Enter your details below.</p>

                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#354338]" htmlFor="email">Email address</label>
                        <input
                            className="w-full rounded-xl border border-[#dce2d8] bg-white px-4 py-3 text-sm text-[#17211c] outline-none transition focus:border-[#718344] focus:ring-2 focus:ring-[#718344]/20"
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#354338]" htmlFor="password">Password</label>
                        <input
                            className="w-full rounded-xl border border-[#dce2d8] bg-white px-4 py-3 text-sm text-[#17211c] outline-none transition focus:border-[#718344] focus:ring-2 focus:ring-[#718344]/20"
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button className="w-full rounded-full bg-[#17211c] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#344638] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#718344]" type="submit">
                        Sign in
                    </button>
                    {message && <p className="rounded-xl bg-[#f0f5e9] p-3 text-sm leading-5 text-[#354338]" role="status">{message}</p>}
                </form>

                <p className="mt-7 text-center text-sm text-[#68716a]">
                    New to Sole District?{" "}
                    <Link className="font-semibold text-[#53653b] underline decoration-[#9aac7e] underline-offset-4 hover:text-[#17211c]" to="/products">
                        Explore the shop
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default Login;
