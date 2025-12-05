"use client";

import Sidebar from "@/component/sidebar";

export default function Profil() {
    return (
        <Sidebar title="">
            <div className="mx-auto max-w-5xl bg-white rounded-xl shadow-2xl p-10">
                <h2 className="text-center font-bold">
                    MY PROFILE
                </h2>

                <div className="flex justify-center mb-6 p-10">
                    <img
                        src="/gopi.png"
                        alt="Profile Picture"
                        className="w-40 h-40 rounded-full object-cover"
                    />
                </div>

                <div className="space-y-3 text-grace-700 p-10">
                    <p>Name: <span className="font-bold">Muhammad Raffi</span>
                    </p>
                    <p>Alamat: <span className="font-bold">Jl. Raya, Jakarta</span>
                    </p>
                    <p>Pemilik Berita: <span className="font-bold">Raffi.</span>
                    </p>
                </div>
            </div>
        </Sidebar>
    )
}