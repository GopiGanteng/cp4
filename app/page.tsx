"use client";

import Image from "next/image";
import Sidebar from "@/component/sidebar";
import { mobilList } from "./data/mobil";

export default function Home() {
 return (
  <Sidebar title="">
    <div className="relative w-full h-[650px] mb-10 rounded-xl overflow-hidden">

      {/* Gambar Banner */}
      <Image
        src="/f1.jpg"
        alt="LM Garage"
        fill
        className="object-cover"
        priority
      />

      {/* Tulisan di dalam gambar */}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-10">
        <h1 className="text-white text-4xl font-bold mb-3">
          Welcome <span className="text-red-800 text-4xl font-extrabold">F1</span>
        </h1>
        <p className="text-white max-w-lg ">
          Formula 1 adalah puncak dari balap mobil, di mana teknologi mutakhir bertemu dengan keterampilan mengemudi yang luar biasa. Setiap balapan adalah pertunjukan kecepatan, strategi, dan ketahanan, menarik jutaan penggemar di seluruh dunia. Dari tikungan tajam hingga garis finish yang mendebarkan, F1 menawarkan pengalaman balap yang tak tertandingi.
        </p>
      </div>

    </div>
 


      {/* ===================== */}
      {/* MOBIL TERSEDIA */}
      {/* ===================== */}

      <div>
       <div className="inline-block bg-black text-white px-6 py-3 rounded-full mt-5 mb-10">
          <h2 className="text-3xl font-bold ">
            PEMAIN <span className="font-extrabold text-red-500">F1</span></h2>
        </div>
       </div>

      

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {mobilList.map((mobil) => (
          <div
            key={mobil.id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition"
          >
            <Image
              src={mobil.gambar}
              alt={mobil.nama}
              width={500}
              height={300}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-semibold">{mobil.nama}</h2>
              <p className="text-gray-600 mt-2">{mobil.deskripsi}</p>

              <p className="text-red-700 font-bold text-lg mt-3">
                {mobil.harga}
              </p>

              <a
                href={`/mobil/detail?id=${mobil.id}`}
                className="block mt-4 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 "
              >
                Lihat Detail
              </a>
            </div>
          </div>
        ))}
      </div>
    </Sidebar>
  );
}