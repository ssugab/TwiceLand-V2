*** Active Route Highlight + Subtle SeparatorMenandai link yang sedang aktif dibuka (menggunakan useLocation().pathname === item.path) dengan warna atau indikator tetap, sehingga user selalu tahu posisinya saat berpindah antara HomePage, Discography, News, atau Profile.


*** Responsive Drawer / Mobile MenuPada layar sempit (md:hidden), menu horizontal 5 item (Profile, Discography, Music Videos, Gallery, News) rawan berdempetan atau keluar layar jika memakai lebar tetap (w-300). Menggantinya menjadi max-w-7xl w-full dan tombol menu di layar kecil akan membuat tata letak lebih aman di berbagai ukuran layar.   


*** Custom Cursor Mengikuti Gerakan (React + requestAnimationFrame)
Jika ingin gambar lightstick atau logo TWICE yang lebih detail, berotasi, atau punya efek trail/glow saat mengarah ke tombol/link, gunakan pointermove + translate3d(x, y, 0) di dalam ref (bukan useState di setiap piksel agar tidak memicu re-render berulang):

Sembunyikan di layar sentuh (hidden md:block atau cek window.matchMedia('(pointer: fine)')), dan hindari memasang custom cursor besar di seluruh layar jika pengguna merasa lag di high-refresh-rate atau layar beresolusi tinggi.

https://github.com/dita-izaty/CandyBongZ-Ring-Animation.git

Untuk menjadikan animasi CandyBong Z Ring dari repositori tersebut sebagai custom cursor di proyek React Twiceland kamu, kita tidak perlu mengimpornya lewat cursor: url(...) CSS (karena CSS cursor hanya mendukung gambar statis dan tidak bisa menjalankan animasi multi-layer/SVG berputar).

Sebagai gantinya, kita ubah komponen/animasi CandyBong Z tersebut menjadi komponen React melayang (pointer-events-none fixed) yang mengikuti koordinat mouse menggunakan requestAnimationFrame dan translate3d agar tetap ringan dan berjalan di 60fps.