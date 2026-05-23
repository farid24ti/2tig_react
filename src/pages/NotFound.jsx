import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
    return (
        <>
            <PageHeader />

            <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-6">

                <div className="relative w-full max-w-4xl bg-gradient-to-r from-green-700 via-green-600 to-emerald-700 rounded-2xl shadow-xl p-10 text-center text-white overflow-hidden">

                    {/* Glow effect (green tone) */}
                    <div className="absolute w-72 h-72 bg-green-400/20 blur-3xl rounded-full -top-20 -left-20"></div>
                    <div className="absolute w-72 h-72 bg-emerald-400/20 blur-3xl rounded-full -bottom-20 -right-20"></div>

                    <div className="relative z-10">

                        {/* 404 */}
                        <h1 className="text-7xl md:text-8xl font-extrabold bg-gradient-to-r from-green-300 to-emerald-400 text-transparent bg-clip-text">
                            404
                        </h1>

                        {/* Title */}
                        <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-green-100">
                            Page Not Found
                        </h2>

                        {/* Description */}
                        <p className="mt-3 text-green-200/80 max-w-md mx-auto leading-relaxed">
                            Sepertinya halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
                        </p>

                        {/* Button */}
                        <Link to="/">
                            <button className="mt-6 px-6 py-3 rounded-xl bg-white text-green-700 font-semibold hover:bg-green-100 transition-all duration-300 shadow-md hover:shadow-lg">
                                Kembali ke Home
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}