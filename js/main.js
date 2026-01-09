const navTentang = document.getElementById("nav-tentang");
const navBeranda = document.getElementById("nav-beranda");
const navMateri = document.getElementById("nav-materi");
const btnMulai = document.getElementById("btnMulai");
const tentangSection = document.getElementById("tentang");
const backTentang = document.getElementById("backTentang");
const materiSection = document.getElementById("materi");
const berandaSection = document.getElementById("beranda");
const materiDetail = document.getElementById("materi-detail");
const backBtn = document.getElementById("backBtn");
const materiTitle = document.getElementById("materi-title");
const materiContent = document.getElementById("materi-content");
const materiItems = document.querySelectorAll(".materi-item");

// Pastikan beranda langsung aktif saat pertama kali dibuka
window.addEventListener("DOMContentLoaded", () => {
  berandaSection.classList.add("active");
  berandaSection.classList.remove("hidden");
});

function showSection(section) {
  const allSections = document.querySelectorAll("section");
  allSections.forEach(sec => {
    if (sec.classList.contains("active")) {
      sec.classList.remove("active");
      setTimeout(() => sec.classList.add("hidden"), 400);
    }
  });

  section.classList.remove("hidden");
  setTimeout(() => section.classList.add("active"), 50);
  window.scrollTo(0, 0);
}

navTentang.addEventListener("click", () => showSection(tentangSection));
backTentang.addEventListener("click", () => showSection(berandaSection));
navBeranda.addEventListener("click", () => showSection(berandaSection));
navMateri.addEventListener("click", () => showSection(materiSection));
btnMulai.addEventListener("click", () => showSection(materiSection));

const materiData = {
  1: { 
    title: "Pengantar Sistem Operasi", 
    content: "Sistem operasi (Operating System/OS) adalah perangkat lunak yang berfungsi sebagai penghubung antara pengguna dan perangkat keras komputer. OS bertanggung jawab untuk mengatur sumber daya komputer seperti CPU, memori, dan perangkat input/output. Tanpa sistem operasi, pengguna tidak dapat berinteraksi dengan komputer secara efisien. Fungsi utama OS meliputi manajemen proses, manajemen memori, manajemen berkas, serta keamanan dan proteksi sistem.\n\nSelain itu, sistem operasi juga menyediakan antarmuka pengguna (User Interface) yang memungkinkan pengguna menjalankan aplikasi dengan mudah. OS modern seperti Windows, Linux, dan macOS memiliki GUI (Graphical User Interface) yang intuitif. OS juga berperan penting dalam multitasking, yaitu kemampuan menjalankan beberapa program secara bersamaan. Dengan memahami sistem operasi, kita dapat memahami bagaimana komputer bekerja dari dalam dan bagaimana sumber daya dikelola agar efisien."
  },
  2: { 
    title: "Manajemen Proses", 
    content: "Manajemen proses adalah bagian dari sistem operasi yang mengatur semua aktivitas yang berkaitan dengan proses. Proses adalah program yang sedang dieksekusi. OS bertanggung jawab untuk membuat, menjadwalkan, dan menghentikan proses. Setiap proses memiliki status seperti New, Ready, Running, Waiting, dan Terminated. OS juga menggunakan Process Control Block (PCB) untuk menyimpan informasi penting seperti ID proses, status, dan penggunaan sumber daya.\n\nDalam sistem multitasking, OS harus memastikan bahwa setiap proses mendapat waktu CPU yang adil. OS juga menangani proses-proses yang saling berkomunikasi melalui mekanisme Inter-Process Communication (IPC). Contohnya, proses dapat bertukar data menggunakan pipe, message queue, atau shared memory. Manajemen proses yang baik memastikan sistem tetap stabil dan responsif meskipun banyak program berjalan bersamaan."
  },
  3: { 
    title: "Penjadwalan CPU", 
    content: "Penjadwalan CPU menentukan proses mana yang akan dijalankan oleh CPU pada waktu tertentu. Tujuannya adalah memaksimalkan penggunaan CPU dan meningkatkan kinerja sistem. Ada beberapa algoritma penjadwalan, antara lain:\n\n1. First Come First Served (FCFS) – proses dijalankan berdasarkan urutan kedatangan.\n2. Shortest Job First (SJF) – proses dengan waktu eksekusi terpendek dijalankan lebih dulu.\n3. Priority Scheduling – proses dengan prioritas tertinggi dijalankan lebih dulu.\n4. Round Robin (RR) – setiap proses mendapat jatah waktu (quantum) yang sama secara bergiliran.\n\nSelain itu, ada juga algoritma Multilevel Queue dan Multilevel Feedback Queue yang digunakan pada sistem modern. Pemilihan algoritma yang tepat bergantung pada kebutuhan sistem, apakah lebih mengutamakan throughput, waktu respons, atau keadilan antar proses."
  },
  4: { 
    title: "Manajemen Memori", 
    content: "Manajemen memori bertugas mengatur penggunaan memori utama (RAM) agar setiap proses mendapat ruang yang cukup untuk dijalankan. OS harus mengalokasikan dan membebaskan memori secara efisien. Teknik umum dalam manajemen memori meliputi:\n\n1. Paging – membagi memori menjadi blok kecil yang disebut halaman (page) untuk menghindari fragmentasi.\n2. Segmentation – membagi memori berdasarkan logika program seperti kode, data, dan stack.\n3. Virtual Memory – memungkinkan sistem menjalankan program yang lebih besar dari kapasitas RAM dengan menggunakan sebagian ruang penyimpanan sekunder.\n\nManajemen memori juga mencakup pengendalian cache, swapping, dan proteksi antar proses agar tidak saling mengganggu. Tujuan utamanya adalah mengoptimalkan penggunaan memori dan menjaga stabilitas sistem."
  },
  5: { 
    title: "Sistem Berkas", 
    content: "Sistem berkas (File System) adalah komponen OS yang mengatur penyimpanan dan pengambilan data di media penyimpanan seperti hard disk atau SSD. OS menyediakan struktur direktori untuk mengorganisasi file dan folder. Setiap file memiliki atribut seperti nama, ukuran, tipe, dan hak akses.\n\nSistem berkas juga menangani operasi seperti pembuatan, pembacaan, penulisan, dan penghapusan file. Contoh sistem berkas yang umum digunakan adalah FAT32, NTFS, ext4, dan APFS. OS juga mengatur buffer cache untuk mempercepat akses data. Dengan sistem berkas yang efisien, pengguna dapat menyimpan dan mengakses data dengan cepat dan aman."
  },
  6: { 
    title: "Manajemen I/O", 
    content: "Manajemen Input/Output (I/O) mengatur komunikasi antara sistem dan perangkat keras seperti keyboard, printer, dan disk. OS menggunakan driver perangkat untuk mengontrol setiap perangkat I/O. Ada dua metode utama dalam manajemen I/O:\n\n1. Interrupt-driven I/O – perangkat memberi sinyal ke CPU saat siap digunakan.\n2. Direct Memory Access (DMA) – memungkinkan perangkat mentransfer data langsung ke memori tanpa melibatkan CPU secara terus-menerus.\n\nManajemen I/O juga mencakup buffer, spooling, dan caching untuk meningkatkan efisiensi. Tujuan utamanya adalah mengurangi waktu tunggu proses dan memastikan komunikasi antar perangkat berjalan lancar."
  },
  7: { 
    title: "Deadlock", 
    content: "Deadlock terjadi ketika dua atau lebih proses saling menunggu sumber daya yang tidak pernah dilepaskan. Misalnya, proses A menunggu sumber daya yang dipegang oleh proses B, sementara proses B menunggu sumber daya yang dipegang oleh proses A. Empat kondisi yang menyebabkan deadlock adalah:\n\n1. Mutual Exclusion – sumber daya hanya dapat digunakan oleh satu proses pada satu waktu.\n2. Hold and Wait – proses menahan satu sumber daya sambil menunggu sumber daya lain.\n3. No Preemption – sumber daya tidak dapat diambil paksa dari proses.\n4. Circular Wait – terdapat rantai proses yang saling menunggu.\n\nOS dapat menangani deadlock dengan tiga pendekatan: pencegahan (prevention), penghindaran (avoidance), dan deteksi serta pemulihan (detection and recovery)."
  },
  8: { 
    title: "Keamanan dan Proteksi", 
    content: "Keamanan dan proteksi dalam sistem operasi bertujuan melindungi data dan sumber daya dari akses tidak sah. Proteksi mengatur hak akses pengguna terhadap file, memori, dan perangkat. Keamanan mencakup mekanisme autentikasi (seperti password dan biometrik), enkripsi data, serta firewall untuk mencegah serangan eksternal.\n\nOS modern juga menerapkan kontrol akses berbasis peran (Role-Based Access Control/RBAC) untuk membatasi hak pengguna sesuai tanggung jawabnya. Selain itu, sistem operasi juga menyediakan audit log untuk mencatat aktivitas pengguna. Tujuan utama keamanan adalah menjaga kerahasiaan, integritas, dan ketersediaan sistem."
  },
  9: { 
    title: "Virtualisasi", 
    content: "Virtualisasi memungkinkan satu komputer fisik menjalankan beberapa sistem operasi secara bersamaan menggunakan perangkat lunak yang disebut hypervisor. Ada dua jenis utama hypervisor:\n\n1. Type 1 (bare-metal) – berjalan langsung di atas perangkat keras, seperti VMware ESXi dan Microsoft Hyper-V.\n2. Type 2 (hosted) – berjalan di atas sistem operasi lain, seperti VirtualBox.\n\nVirtualisasi meningkatkan efisiensi penggunaan sumber daya, memudahkan pengujian sistem, dan mendukung komputasi awan (cloud computing). Teknologi ini juga digunakan dalam container seperti Docker untuk menjalankan aplikasi secara terisolasi."
  },
  10: { 
    title: "Studi Kasus Sistem Operasi Modern", 
    content: "Sistem operasi modern seperti Windows 11, Linux, dan Android memiliki arsitektur modular yang memungkinkan fleksibilitas tinggi. Windows menggunakan kernel hibrida yang menggabungkan keunggulan kernel monolitik dan mikro. Linux bersifat open-source dan digunakan di berbagai perangkat mulai dari server hingga smartphone. Android, yang berbasis kernel Linux, dirancang khusus untuk perangkat mobile dengan dukungan aplikasi berbasis Java dan Kotlin.\n\nSetiap sistem operasi memiliki keunggulan dan kelemahan tersendiri. Windows unggul dalam kompatibilitas aplikasi, Linux unggul dalam stabilitas dan keamanan, sedangkan Android unggul dalam fleksibilitas dan ekosistem aplikasi. Dengan memahami studi kasus ini, mahasiswa dapat melihat bagaimana konsep dasar sistem operasi diterapkan dalam dunia nyata."
  }
};

// Efek teks mengetik
function typeEffect(element, text, speed = 30) {
  element.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

materiItems.forEach(item => {
  item.addEventListener("click", () => {
    const id = item.getAttribute("data-materi");
    materiTitle.textContent = materiData[id].title;
    showSection(materiDetail);

    const introText = "✨ Mari kita lihat kilas balik materi ini...";
    materiContent.textContent = "";
    typeEffect(materiContent, introText, 40);

    setTimeout(() => {
      materiContent.innerHTML += "\n\n" + materiData[id].content;
    }, introText.length * 40 + 500);
  });
});

backBtn.addEventListener("click", () => showSection(materiSection));