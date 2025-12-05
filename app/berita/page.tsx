"use client";

import Sidebar from "@/component/sidebar";

export default function Berita() {
    const beritaList = [
        {
            id: 1,
            judul: "McLaren Pertanyakan Penggantian Power Unit Max Versttappen",
            deskripsi: "McLaren mencari kejelasan dari FIA apakah keputusan Red Bull  mengganti Power Unit Max Verstappen akan berdampak pada cost-cap mereka. Red Bull menarik Verstappen untuk start dari pit-lane di Sao Paulo pada hari Minggu untuk melakukan perubahan signifikan pada mobilnya. Salah satunya adalah penggantian Power Unit Honda baru pada mobil juara dunia empat kali itu, yang akan sangat penting untuk sisa musim.",
            gambar: "/mx.png",
            tanggal: "2025-11-12"
    
        },
        {
            id: 2,
            judul: "Kehilangan Beberapa Kru, Direktur Alpine Anggap Hadirnya Cadillac Merugikan",
            deskripsi: "Musim Formula 1 2025 akan segera berakhir dan Alpine tampaknya menutup tahun ini sebagai juru kunci klasemen. Direktur pelaksana Steve Nielsen mengatakan kepada Motorsport.com dalam sebuah wawancara eksklusif bahwa tim asal Prancis ini sedang berjuang dalam beberapa hal. Kedatangan tim kesebelas yang baru, Cadillac, tidak membantu, malah merugikan.",
            gambar: "/alpine.png",
            tanggal: "2023-09-01"
    
        },
        {
            id: 3,
            judul: "Piastri Disarankan Pergi dari McLaren Jika Gagal Juara Dunia 2025",
            deskripsi: "Mantan Team Principal Haas, Guenther Steiner, merasa Oscar Piastri harus meninggalkan McLaren jika ia gagal meraih gelar juara dunia F1 tahun ini. Piastri tampak menjadi favorit juara setelah memimpin klasemen pembalap selama 15 putaran sebelum mengalami penurunan performa yang dramatis yang menghancurkan harapannya untuk meraih gelar juara dunia pertamanya.",
            gambar: "/pia.png",
            tanggal: "2025-11-14"
    
        },
        {
            id: 4,
            judul: "Leclerc Meminta Ferrari BERSATU usai Mimpi Buruk Sao Paulo",
            deskripsi: "Ferrari melihat kedua mobil mereka pensiun dari balapan hari Minggu di Interlagos, Charles Leclerc terjebak dalam tabrakan antara Oscar Piastri dan Kimi Antonelli di Tikungan 1, Suspensi depan pembalap asal Monako itu rusak dan ban depan kirinya terlepas, sehingga balapan langsung berakhir, Lewis Hamilton juga mengalami akhir pekan yang sulit, gagal masuk 10 besar di kedua sesi kualifikasi.",
            gambar: "/lec.png",
            tanggal: "2025-11-11"
    
        },
        {
            id: 5,
            judul: "Audi Memamerkan Konsep Livery 2026 Jelang Musim Debut F1",
            deskripsi: "Audi telah meluncurkan skema warna yang akan ditampilkan pada mobil F1 pertama mereka pada tahun 2026. Raksasa otomotif Jerman akan memasuki F1 musim depan dengan sasis dan unit daya mereka sendiri, mengmbil alih tim Sauber. Audi mengatakan konsep hati untuk R26 Memberikan preview yang sangat berbeda dari skema warna dan desain mobil balap Formula 1 pertama merek tersebut, yang akan diluncurkan pada Januari 2026.",
            gambar: "/audi.png",
            tanggal: "2025-11-13"
    
        },
        {
            id: 6,
            judul: "Pirelli Batasi Umur Pakai Ban F1 untuk Grand Prix Qatar",
            deskripsi: "Para pembalap diminta untuk melakukan setidaknya dua pit-stop di F1 GP Qatar 2025 di tengah kekhawatiran ban untuk putaran Lusail.Pirelli membatasi panjang maksimal dari satu stint di Lusail, di mana para pembalap hanya diizinkan menyelesaikan 25 putaran per set ban selama akhir pekan di Qatar. Dengan balapan Qatar yang berlangsung sepanjang 57 putaran, semua pembalap harus menyelesaikan balapan dengan strategi dua pit-stop.",
            gambar: "/qa.png",
            tanggal: "2025-11-17"
    
        },
    ]    
    return(
        <Sidebar title="">
            <div className="font-bold text-black text-center text-2xl ">
                Berita <span className="text-red-700 font-extrabold">F1</span></div>
        <div className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto mt-10">
        {beritaList.map((berita) => (
          <div
            key={berita.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition p-4"
          >
            {berita.gambar && (
              <img
                src={berita.gambar}
                alt={berita.judul}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            )}
            <h3 className="text-xl font-bold text-blue-800 mb-2">
              {berita.judul}
            </h3>
            <p className="text-sm text-gray-500 mb-3">{berita.tanggal}</p>
            <p className="text-gray-700 text-sm">{berita.deskripsi}</p>
          </div>
        ))}
      </div>
        </Sidebar>
    )
};        