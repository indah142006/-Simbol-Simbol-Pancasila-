/**
 * Data Materi PKN Kelas 4 SD: Makna Simbol-Simbol Pancasila
 * Kurikulum Merdeka - Pendidikan Pancasila
 */

window.PANCASILA_DATA = {
  garudaIntro: {
    title: "Mengenal Lambang Negara: Garuda Pancasila",
    subtitle: "Klik bagian-bagian Garuda di samping untuk membuka rahasia angkanya!",
    summary:
      "Kata Pancasila berasal dari bahasa Sanskerta: 'Panca' artinya lima, dan 'Sila' artinya dasar atau asas. Jadi, Pancasila berarti lima dasar yang menjadi pedoman hidup bangsa Indonesia.",
    hotspots: [
      {
        id: "sayap",
        label: "17 Helai Bulu Sayap",
        badge: "Tanggal 17",
        color: "#f59e0b",
        desc: "Masing-masing sayap kanan dan kiri Garuda memiliki 17 helai bulu yang melambangkan tanggal 17 (hari Proklamasi Kemerdekaan Indonesia)."
      },
      {
        id: "ekor",
        label: "8 Helai Bulu Ekor",
        badge: "Bulan Agustus",
        color: "#38bdf8",
        desc: "Pada bagian ekor Garuda terdapat 8 helai bulu yang melambangkan bulan ke-8, yaitu bulan Agustus."
      },
      {
        id: "pangkal-leher",
        label: "19 Bulu Pangkal & 45 Bulu Leher",
        badge: "Tahun 1945",
        color: "#a855f7",
        desc: "Di bawah perisai terdapat 19 helai bulu dan di leher terdapat 45 helai bulu. Jika digabungkan dengan sayap dan ekor menjadi 17 - 8 - 1945 (Hari Kemerdekaan RI)!"
      },
      {
        id: "khatulistiwa",
        label: "Garis Hitam Khatulistiwa",
        badge: "Letak Geografis",
        color: "#1e293b",
        desc: "Garis hitam tebal yang melintang di tengah perisai melambangkan garis khatulistiwa yang melewati wilayah kepulauan Indonesia."
      },
      {
        id: "pita",
        label: "Pita Bhinneka Tunggal Ika",
        badge: "Semboyan Bangsa",
        color: "#ef4444",
        desc: "Pita putih yang dicengkeram kaki Garuda bertuliskan 'Bhinneka Tunggal Ika' dari Kitab Sutasoma karya Mpu Tantular, artinya 'Berbeda-beda tetapi tetap satu jua'."
      },
      {
        id: "warna",
        label: "Warna Perisai & Keemasan",
        badge: "Makna Warna",
        color: "#eab308",
        desc: "Warna merah pada perisai berarti keberanian, putih berarti kesucian dan kebenaran, hitam berarti keabadian, dan warna kuning emas Garuda melambangkan keagungan."
      }
    ]
  },

  silas: [
    {
      id: 1,
      silaNumber: "Sila ke-1",
      bunyi: "Ketuhanan Yang Maha Esa",
      symbolName: "Bintang Tunggal",
      worldTitle: "Kerajaan Bintang Cahaya",
      image: "assets/images/sila-1-bintang.jpg",
      bgColorName: "Hitam",
      bgCss: "linear-gradient(135deg, #101736 0%, #1d2248 100%)",
      accent: "#ffd15c",
      badgeIcon: "★",
      shieldSlot: "center",
      shieldPositionLabel: "Tengah Perisai (Latar Hitam)",
      garaIntro:
        "Selamat datang di Kerajaan Bintang Cahaya! Bintang emas yang berkilau di tengah perisai adalah cahaya petunjuk bagi seluruh rakyat Indonesia.",
      meaningPoints: [
        {
          icon: "✨",
          title: "Cahaya Rohani dari Tuhan",
          text: "Bintang emas melambangkan cahaya kerohanian yang dipancarkan oleh Tuhan Yang Maha Esa kepada setiap umat manusia."
        },
        {
          icon: "⭐",
          title: "Lima Sudut Bintang",
          text: "Lima sudut pada bintang menggambarkan cahaya yang menyinari lima sila Pancasila serta menghormati keragaman agama di Indonesia."
        },
        {
          icon: "🌌",
          title: "Latar Belakang Hitam",
          text: "Warna hitam melambangkan warna alam dan keabadian, bahwa Tuhan adalah sumber dari segala kehidupan di alam semesta."
        }
      ],
      examples: [
        { icon: "🙏", text: "Berdoa dengan sungguh-sungguh sebelum dan sesudah belajar atau makan." },
        { icon: "🕌", text: "Rajin beribadah sesuai agama dan kepercayaan masing-masing." },
        { icon: "🤝", text: "Menghormati teman yang berbeda agama saat sedang beribadah." },
        { icon: "🕊️", text: "Tidak mengejek atau mengganggu perayaan hari besar agama lain." }
      ],
      magicFact:
        "Tahukah kamu? Bintang terletak tepat di tengah perisai karena ketuhanan menjadi cahaya utama yang menuntun keempat sila lainnya!",
      miniCheck: {
        question: "Apa makna utama cahaya bintang emas pada simbol Sila ke-1?",
        options: [
          "Cahaya kerohanian dari Tuhan Yang Maha Esa",
          "Kekayaan hasil laut di Indonesia",
          "Kebiasaan musyawarah warga desa"
        ],
        correctIndex: 0,
        feedbackOk: "Tepat sekali! Bintang emas melambangkan cahaya rohani dari Tuhan Yang Maha Esa.",
        feedbackTry: "Hampir benar! Ingat lagi ya: bintang yang bersinar terang melambangkan cahaya rohani dari Tuhan."
      }
    },
    {
      id: 2,
      silaNumber: "Sila ke-2",
      bunyi: "Kemanusiaan yang Adil dan Beradab",
      symbolName: "Rantai Emas",
      worldTitle: "Jembatan Rantai Persaudaraan",
      image: "assets/images/sila-2-rantai.jpg",
      bgColorName: "Merah",
      bgCss: "linear-gradient(135deg, #8b1228 0%, #c81e3f 100%)",
      accent: "#ff8c69",
      badgeIcon: "⛓️",
      shieldSlot: "bottom-right",
      shieldPositionLabel: "Kanan Bawah dari Depan / Kiri Bawah Garuda (Latar Merah)",
      garaIntro:
        "Wah, lihat rantai emas yang berkilau ini! Coba perhatikan bentuk mata rantainya dengan teliti—ada dua bentuk berbeda yang saling berpegangan erat!",
      meaningPoints: [
        {
          icon: "🟦",
          title: "Mata Rantai Persegi (Kotak)",
          text: "Mata rantai yang berbentuk persegi atau segi empat melambangkan kaum laki-laki."
        },
        {
          icon: "🟡",
          title: "Mata Rantai Lingkaran (Bulat)",
          text: "Mata rantai yang berbentuk lingkaran atau bulatan melambangkan kaum perempuan."
        },
        {
          icon: "💞",
          title: "Saling Berkait Tanpa Putus",
          text: "Rantai yang menyambung erat membentuk lingkaran bermakna bahwa manusia—laki-laki dan perempuan—saling membutuhkan, harus bersatu, dan saling membantu."
        },
        {
          icon: "🛡️",
          title: "Latar Belakang Merah",
          text: "Warna merah melambangkan keberanian dalam menegakkan kebenaran, keadilan, dan rasa kemanusiaan."
        }
      ],
      examples: [
        { icon: "🩹", text: "Segera menolong teman yang terjatuh saat bermain di halaman sekolah." },
        { icon: "💬", text: "Berbicara sopan dan menghormati guru, orang tua, serta sesama teman." },
        { icon: "🎁", text: "Menyisihkan uang jajan untuk membantu korban bencana alam." },
        { icon: "💛", text: "Tidak membeda-bedakan atau mengejek teman (anti perundungan)." }
      ],
      magicFact:
        "Tahukah kamu? Pada rantai emas Pancasila terdapat 17 mata rantai yang tersambung utuh—tidak ada satu pun yang terputus!",
      miniCheck: {
        question: "Pada simbol Rantai Emas Sila ke-2, mata rantai berbentuk LINGKARAN melambangkan...",
        options: [
          "Perempuan",
          "Laki-laki",
          "Pemimpin desa"
        ],
        correctIndex: 0,
        feedbackOk: "Hebat! Lingkaran melambangkan perempuan, sedangkan persegi melambangkan laki-laki.",
        feedbackTry: "Yuk ingat lagi: Persegi = laki-laki, sedangkan Lingkaran = perempuan!"
      }
    },
    {
      id: 3,
      silaNumber: "Sila ke-3",
      bunyi: "Persatuan Indonesia",
      symbolName: "Pohon Beringin",
      worldTitle: "Rimba Beringin Persatuan",
      image: "assets/images/sila-3-beringin.jpg",
      bgColorName: "Putih",
      bgCss: "linear-gradient(135deg, #215e46 0%, #3d8b68 100%)",
      accent: "#6ee7b7",
      badgeIcon: "🌳",
      shieldSlot: "top-right",
      shieldPositionLabel: "Kanan Atas dari Depan / Kiri Atas Garuda (Latar Putih)",
      garaIntro:
        "Sejuk sekali di Rimba Beringin! Pohon besar ini punya daun yang rimbun dan banyak akar gantung yang menjuntai. Ayo cari tahu maknanya!",
      meaningPoints: [
        {
          icon: "🌿",
          title: "Pohon Besar & Daun Rimbun",
          text: "Melambangkan negara Indonesia yang kuat dan menjadi tempat berteduh serta berlindung bagi seluruh rakyat Indonesia."
        },
        {
          icon: "🌱",
          title: "Akar Tunjang yang Kuat",
          text: "Akar utama yang menghujam kuat ke tanah melambangkan persatuan dan kesatuan bangsa Indonesia yang kokoh dan tidak mudah goyah."
        },
        {
          icon: "🎋",
          title: "Akar Gantung (Sulur) Menjalar",
          text: "Sulur-sulur yang bergantungan dari berbagai arah melambangkan keberagaman suku, budaya, bahasa, dan adat istiadat yang tetap menyatu dalam satu bangsa."
        },
        {
          icon: "🤍",
          title: "Latar Belakang Putih",
          text: "Warna putih melambangkan kesucian, ketulusan, dan niat bersih dalam menjaga persatuan bangsa."
        }
      ],
      examples: [
        { icon: "🇮🇩", text: "Mengikuti upacara bendera hari Senin dengan tertib dan penuh semangat." },
        { icon: "🧹", text: "Bekerja sama melaksanakan piket kelas dan gotong royong membersihkan sekolah." },
        { icon: "👘", text: "Menghargai tarian, lagu daerah, dan bahasa daerah teman dari suku lain." },
        { icon: "🛍️", text: "Bangga memakai produk dan kerajinan buatan dalam negeri Indonesia." }
      ],
      magicFact:
        "Tahukah kamu? Meskipun sulur pohon beringin tumbuh menyebar ke mana-mana, semuanya tetap berasal dari satu batang pohon yang sama—sama seperti Indonesia!",
      miniCheck: {
        question: "Sulur atau akar gantung yang menjalar pada Pohon Beringin melambangkan...",
        options: [
          "Keberagaman suku dan budaya Indonesia yang tetap bersatu",
          "Kebutuhan sandang dan pangan rakyat",
          "Cahaya bintang di langit malam"
        ],
        correctIndex: 0,
        feedbackOk: "Luar biasa! Sulur pohon beringin melambangkan keragaman suku & budaya yang menyatu di Indonesia.",
        feedbackTry: "Coba perhatikan lagi: banyak sulur yang tetap satu pohon melambangkan keberagaman yang bersatu."
      }
    },
    {
      id: 4,
      silaNumber: "Sila ke-4",
      bunyi: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
      symbolName: "Kepala Banteng",
      worldTitle: "Balai Musyawarah Banteng",
      image: "assets/images/sila-4-banteng.svg",
      bgColorName: "Merah",
      bgCss: "linear-gradient(135deg, #7f1d1d 0%, #b91c1c 100%)",
      accent: "#fca5a5",
      badgeIcon: "🐂",
      shieldSlot: "top-left",
      shieldPositionLabel: "Kiri Atas dari Depan / Kanan Atas Garuda (Latar Merah)",
      garaIntro:
        "Di Balai Musyawarah ini, sang Banteng yang gagah namun bijaksana mengajarkan cara berdiskusi dengan damai! Mengapa ya dipilih simbol Kepala Banteng?",
      meaningPoints: [
        {
          icon: "🐂",
          title: "Hewan Sosial yang Suka Berkumpul",
          text: "Banteng adalah hewan sosial yang senang hidup berkelompok, kompak, dan saling menjaga satu sama lain."
        },
        {
          icon: "🗣️",
          title: "Lambang Musyawarah & Mufakat",
          text: "Kebiasaan banteng berkumpul melambangkan rakyat Indonesia yang berkumpul bersama untuk bermusyawarah mencari keputusan terbaik."
        },
        {
          icon: "💡",
          title: "Hikmat Kebijaksanaan",
          text: "Setiap masalah diselesaikan dengan akal sehat, hati nurani, dan rasa tanggung jawab—bukan dengan marah atau memaksa teman."
        },
        {
          icon: "❤️",
          title: "Latar Belakang Merah",
          text: "Melambangkan semangat dan keberanian menyampaikan pendapat secara jujur dan santun."
        }
      ],
      examples: [
        { icon: "🗳️", text: "Memilih ketua kelas melalui musyawarah atau pemungutan suara secara adil." },
        { icon: "👂", text: "Mendengarkan pendapat teman dengan baik saat berdiskusi kelompok." },
        { icon: "🙋", text: "Berani mengangkat tangan untuk menyampaikan usul secara sopan." },
        { icon: "🤝", text: "Menerima dan melaksanakan hasil keputusan bersama dengan lapang dada." }
      ],
      magicFact:
        "Tahukah kamu? Di alam liar, kawanan banteng selalu bersatu menghadapi bahaya bersama—itulah mengapa banteng melambangkan kekuatan kebersamaan dalam musyawarah!",
      miniCheck: {
        question: "Mengapa banteng dipilih menjadi simbol Sila ke-4 Pancasila?",
        options: [
          "Karena banteng adalah hewan sosial yang suka berkumpul seperti musyawarah",
          "Karena banteng bisa terbang tinggi di langit",
          "Karena banteng hidup menyendiri di gua"
        ],
        correctIndex: 0,
        feedbackOk: "Benar sekali! Banteng suka berkumpul dan berkelompok, sama seperti rakyat yang bermusyawarah.",
        feedbackTry: "Ingat sifat banteng ya: banteng adalah hewan sosial yang suka berkumpul!"
      }
    },
    {
      id: 5,
      silaNumber: "Sila ke-5",
      bunyi: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
      symbolName: "Padi dan Kapas",
      worldTitle: "Lumbung Kemakmuran Nusantara",
      image: "assets/images/sila-5-padi-kapas.jpg",
      bgColorName: "Putih",
      bgCss: "linear-gradient(135deg, #a16207 0%, #d97706 100%)",
      accent: "#fde047",
      badgeIcon: "🌾",
      shieldSlot: "bottom-left",
      shieldPositionLabel: "Kiri Bawah dari Depan / Kanan Bawah Garuda (Latar Putih)",
      garaIntro:
        "Selamat datang di Lumbung Kemakmuran! Lihatlah butiran padi kuning keemasan dan bunga kapas putih yang lembut. Keduanya sangat penting bagi hidup kita!",
      meaningPoints: [
        {
          icon: "🌾",
          title: "Padi Melambangkan Pangan",
          text: "Padi menghasilkan beras yang menjadi makanan pokok rakyat Indonesia. Padi melambangkan kebutuhan pangan (makanan) agar rakyat sejahtera."
        },
        {
          icon: "☁️",
          title: "Kapas Melambangkan Sandang",
          text: "Kapas diolah menjadi benang dan kain pakaian. Kapas melambangkan kebutuhan sandang (pakaian) yang layak bagi semua orang."
        },
        {
          icon: "⚖️",
          title: "Keadilan & Kemakmuran Merata",
          text: "Pangan dan sandang adalah kebutuhan dasar manusia. Simbol ini bermakna tujuan negara adalah mewujudkan kesejahteraan dan keadilan bagi seluruh rakyat tanpa membeda-bedakan."
        },
        {
          icon: "🤍",
          title: "Latar Belakang Putih",
          text: "Melambangkan kemurnian, ketulusan, dan keadilan yang bersih bagi semua warga negara."
        }
      ],
      examples: [
        { icon: "⚖️", text: "Membagi tugas piket atau kue kepada semua teman secara adil." },
        { icon: "🐷", text: "Rajin menabung, hidup hemat, dan tidak membuang-buang makanan." },
        { icon: "👏", text: "Menghargai hasil karya teman dan memberi semangat kepada mereka." },
        { icon: "🏫", text: "Menjaga fasilitas sekolah seperti buku perpustakaan dan meja belajar bersama." }
      ],
      magicFact:
        "Tahukah kamu? Pada gambar resmi negara, jumlah butir padi berjumlah 17 dan bunga kapas berjumlah 8—mengingatkan pada tanggal dan bulan kemerdekaan 17 Agustus!",
      miniCheck: {
        question: "Pada simbol Sila ke-5, PADI dan KAPAS masing-masing melambangkan...",
        options: [
          "Pangan (makanan) dan Sandang (pakaian)",
          "Keberanian dan Kekuatan",
          "Langit dan Lautan"
        ],
        correctIndex: 0,
        feedbackOk: "Sempurna! Padi melambangkan pangan (makanan) dan kapas melambangkan sandang (pakaian).",
        feedbackTry: "Ingat baik-baik ya: Padi jadi nasi (pangan), sedangkan Kapas jadi kain baju (sandang)!"
      }
    }
  ],

  secretMatchPairs: [
    {
      id: "m1",
      part: "Mata rantai persegi & lingkaran",
      sila: "Sila ke-2",
      meaning: "Laki-laki dan perempuan yang saling membantu tanpa putus"
    },
    {
      id: "m2",
      part: "Akar gantung (sulur) pohon beringin",
      sila: "Sila ke-3",
      meaning: "Beragam suku dan budaya Indonesia yang tetap satu bangsa"
    },
    {
      id: "m3",
      part: "Bintang bersudut lima berlatar hitam",
      sila: "Sila ke-1",
      meaning: "Cahaya rohani Tuhan Yang Maha Esa bagi seluruh manusia"
    },
    {
      id: "m4",
      part: "Kepala banteng yang suka berkumpul",
      sila: "Sila ke-4",
      meaning: "Kebiasaan rakyat berkumpul bermusyawarah mengambil keputusan"
    },
    {
      id: "m5",
      part: "Setangkai padi dan kapas",
      sila: "Sila ke-5",
      meaning: "Kebutuhan pangan dan sandang yang adil bagi seluruh rakyat"
    }
  ],

  quizQuestions: [
    {
      id: 1,
      silaId: 1,
      category: "Makna Simbol Sila 1",
      image: "assets/images/sila-1-bintang.jpg",
      question: "Simbol Bintang Emas pada sila pertama Pancasila melambangkan...",
      options: [
        "Cahaya kerohanian dari Tuhan Yang Maha Esa",
        "Kebutuhan makanan dan pakaian rakyat",
        "Kebiasaan berkumpul untuk bermusyawarah",
        "Keberagaman suku di seluruh Indonesia"
      ],
      correctIndex: 0,
      hint: "Ingat! Bintang yang bersinar di langit gelap menjadi penunjuk cahaya rohani dari Tuhan.",
      explanation: "Bintang emas bersudut lima dengan latar belakang hitam melambangkan cahaya kerohanian yang dipancarkan oleh Tuhan Yang Maha Esa kepada manusia."
    },
    {
      id: 2,
      silaId: 2,
      category: "Makna Simbol Sila 2",
      image: "assets/images/sila-2-rantai.jpg",
      question: "Pada simbol Rantai Emas Sila ke-2, terdapat mata rantai berbentuk persegi dan lingkaran. Mata rantai berbentuk PERSEGI melambangkan...",
      options: [
        "Perempuan",
        "Laki-laki",
        "Anak-anak",
        "Pemimpin"
      ],
      correctIndex: 1,
      hint: "Ada dua bentuk pada rantai Sila ke-2: lingkaran melambangkan perempuan, jadi bentuk persegi melambangkan...",
      explanation: "Pada simbol Rantai Emas, mata rantai berbentuk persegi (kotak) melambangkan laki-laki, sedangkan mata rantai berbentuk lingkaran melambangkan perempuan."
    },
    {
      id: 3,
      silaId: 2,
      category: "Makna Simbol Sila 2",
      image: "assets/images/sila-2-rantai.jpg",
      question: "Mata rantai pada simbol Sila ke-2 digambarkan saling berkait tanpa putus. Hal ini bermakna bahwa...",
      options: [
        "Manusia bisa hidup sendiri tanpa bantuan orang lain",
        "Semua manusia harus saling membutuhkan, bersatu, dan tolong-menolong",
        "Hanya orang kaya yang perlu saling membantu",
        "Setiap daerah harus memiliki aturan sendiri"
      ],
      correctIndex: 1,
      hint: "Bayangkan jika rantai saling berpegangan erat membentuk lingkaran utuh—tidak ada yang terpisah!",
      explanation: "Rantai yang saling berkaitan tanpa putus melambangkan hubungan antarmanusia yang saling membutuhkan, bersatu, dan saling membantu dengan penuh rasa kemanusiaan."
    },
    {
      id: 4,
      silaId: 3,
      category: "Makna Simbol Sila 3",
      image: "assets/images/sila-3-beringin.jpg",
      question: "Pohon Beringin yang besar dan berdaun rimbun dipilih menjadi simbol Sila ke-3 karena melambangkan...",
      options: [
        "Tempat berteduh dan berlindung bagi seluruh rakyat Indonesia",
        "Kecepatan dan ketangkasan saat berolahraga",
        "Makanan pokok bangsa Indonesia sehari-hari",
        "Keberanian menghadapi musuh seorang diri"
      ],
      correctIndex: 0,
      hint: "Saat hari panas atau hujan, di bawah pohon besar berdaun rimbun kita bisa melakukan apa?",
      explanation: "Pohon beringin yang besar dan rindang melambangkan negara Indonesia sebagai tempat berteduh dan berlindung bagi seluruh rakyatnya."
    },
    {
      id: 5,
      silaId: 3,
      category: "Makna Simbol Sila 3",
      image: "assets/images/sila-3-beringin.jpg",
      question: "Akar gantung atau sulur yang menjalar dari segala arah pada Pohon Beringin melambangkan...",
      options: [
        "Banyaknya jenis hewan buas di hutan",
        "Keberagaman suku, budaya, dan bahasa yang menyatu dalam satu bangsa",
        "Kebutuhan sandang dan pangan masyarakat",
        "Pembagian tugas piket di sekolah"
      ],
      correctIndex: 1,
      hint: "Walau sulurnya menjalar ke berbagai arah, semuanya tetap menempel pada satu pohon Indonesia!",
      explanation: "Sulur atau akar gantung pada pohon beringin melambangkan keragaman suku, adat, budaya, dan agama di Indonesia yang tetap bersatu di bawah Negara Kesatuan Republik Indonesia."
    },
    {
      id: 6,
      silaId: 4,
      category: "Makna Simbol Sila 4",
      image: "assets/images/sila-4-banteng.svg",
      question: "Mengapa Kepala Banteng digunakan sebagai simbol Sila ke-4 Pancasila?",
      options: [
        "Karena banteng adalah hewan sosial yang suka berkumpul, melambangkan musyawarah",
        "Karena banteng memiliki tanduk yang terbuat dari emas",
        "Karena banteng hidup sendiri dan tidak suka berteman",
        "Karena banteng menjadi bahan pakaian rakyat"
      ],
      correctIndex: 0,
      hint: "Sila ke-4 sangat erat dengan kata 'permusyawaratan'—hewan banteng punya kebiasaan hidup berkelompok!",
      explanation: "Banteng adalah hewan sosial yang suka hidup berkelompok dan berkumpul. Sifat ini menggambarkan rakyat Indonesia yang berkumpul bermusyawarah untuk mengambil keputusan bersama."
    },
    {
      id: 7,
      silaId: 5,
      category: "Makna Simbol Sila 5",
      image: "assets/images/sila-5-padi-kapas.jpg",
      question: "Pada simbol Sila ke-5, Padi dan Kapas melambangkan dua kebutuhan pokok manusia, yaitu...",
      options: [
        "Rumah dan kendaraan",
        "Pangan (makanan) dan Sandang (pakaian)",
        "Pendidikan dan hiburan",
        "Keberanian dan kesucian"
      ],
      correctIndex: 1,
      hint: "Padi diolah menjadi beras untuk dimasak, sedangkan kapas dipintal menjadi benang untuk dibuat baju!",
      explanation: "Padi melambangkan pangan (kebutuhan makanan) dan kapas melambangkan sandang (kebutuhan pakaian). Keduanya melambangkan kesejahteraan dan kemakmuran yang merata bagi seluruh rakyat."
    },
    {
      id: 8,
      silaId: 0,
      category: "Lambang Garuda Pancasila",
      image: "assets/images/bg-kingdom.jpg",
      question: "Garis hitam tebal yang melintang tepat di tengah Perisai Garuda Pancasila melambangkan...",
      options: [
        "Jalan raya terpanjang di Indonesia",
        "Garis khatulistiwa yang melintasi Indonesia",
        "Batas antara siang dan malam",
        "Sungai terbesar di Pulau Jawa"
      ],
      correctIndex: 1,
      hint: "Indonesia berada tepat di daerah tropis yang dilewati garis khayal di tengah bumi!",
      explanation: "Garis hitam tebal di tengah perisai melukiskan garis khatulistiwa yang melintasi wilayah kepulauan Indonesia (Sesuai UU No. 24 Tahun 2009 Pasal 48)."
    },
    {
      id: 9,
      silaId: 0,
      category: "Lambang Garuda Pancasila",
      image: "assets/images/bg-kingdom.jpg",
      question: "Jumlah bulu pada sayap, ekor, pangkal ekor, dan leher Garuda Pancasila (17, 8, 19, dan 45) melambangkan...",
      options: [
        "Jumlah pulau besar dan kecil di Nusantara",
        "Tanggal Proklamasi Kemerdekaan Indonesia, 17 Agustus 1945",
        "Jumlah suku bangsa yang tinggal di Pulau Kalimantan",
        "Usia burung Garuda saat pertama kali dibuat"
      ],
      correctIndex: 1,
      hint: "Coba baca angka 17 - 8 - 19 - 45 secara berurutan!",
      explanation: "17 bulu sayap (tanggal 17), 8 bulu ekor (bulan Agustus), 19 bulu pangkal perisai dan 45 bulu leher (tahun 1945) melambangkan hari kemerdekaan RI 17 Agustus 1945."
    },
    {
      id: 10,
      silaId: 1,
      category: "Pengamalan Sila 1",
      image: "assets/images/sila-1-bintang.jpg",
      question: "Saat jam istirahat, Raka melihat temannya yang berbeda agama sedang bersiap melaksanakan ibadah. Sikap Raka yang mencerminkan simbol Bintang Emas adalah...",
      options: [
        "Mengajak teman itu bermain bola supaya tidak jadi beribadah",
        "Menjaga ketenangan dan menghormati temannya agar dapat beribadah dengan khusyuk",
        "Menertawakan cara beribadah temannya",
        "Mengunci pintu tempat ibadah dari luar"
      ],
      correctIndex: 1,
      hint: "Sila ke-1 mengajarkan toleransi dan saling menghormati kebebasan beribadah!",
      explanation: "Menghormati teman yang berbeda agama saat beribadah dan menjaga kerukunan antarumat beragama adalah pengamalan Sila ke-1 Pancasila."
    },
    {
      id: 11,
      silaId: 2,
      category: "Pengamalan Sila 2",
      image: "assets/images/sila-2-rantai.jpg",
      question: "Di sekolah, Siti terjatuh dan buku-bukunya berserakan di lantai. Edo segera membantunya berdiri dan merapikan buku tersebut. Sikap Edo sesuai dengan sila bersimbol...",
      options: [
        "Pohon Beringin",
        "Rantai Emas",
        "Kepala Banteng",
        "Padi dan Kapas"
      ],
      correctIndex: 1,
      hint: "Menolong teman yang kesusahan dengan rasa peduli adalah wujud kemanusiaan yang adil dan beradab!",
      explanation: "Sikap tolong-menolong dan peduli terhadap sesama merupakan pengamalan Sila ke-2 yang bersimbol Rantai Emas."
    },
    {
      id: 12,
      silaId: 3,
      category: "Pengamalan Sila 3",
      image: "assets/images/sila-3-beringin.jpg",
      question: "Kelas 4 mengadakan pentas seni budaya daerah. Semua siswa saling bertepuk tangan dan menghargai tarian daerah dari provinsi lain. Sikap tersebut sesuai dengan makna simbol...",
      options: [
        "Pohon Beringin (Sila ke-3)",
        "Kepala Banteng (Sila ke-4)",
        "Bintang Tunggal (Sila ke-1)",
        "Rantai Emas (Sila ke-2)"
      ],
      correctIndex: 0,
      hint: "Menghargai keragaman budaya untuk mempererat persatuan bangsa adalah makna sulur-sulur pohon ini!",
      explanation: "Menghargai perbedaan budaya dan menjaga kerukunan demi persatuan bangsa mencerminkan Sila ke-3 yang bersimbol Pohon Beringin."
    },
    {
      id: 13,
      silaId: 4,
      category: "Pengamalan Sila 4",
      image: "assets/images/sila-4-banteng.svg",
      question: "Siswa kelas 4 akan menentukan tujuan karya wisata sekolah melalui diskusi kelas. Namun, usulan Dito tidak terpilih oleh suara terbanyak. Sikap Dito yang mencerminkan simbol Kepala Banteng adalah...",
      options: [
        "Marah dan menolak ikut karya wisata",
        "Menerima hasil keputusan musyawarah dengan lapang dada",
        "Memaksa teman-teman mengubah pilihan sesuai keinginannya",
        "Meninggalkan ruang kelas saat diskusi belum selesai"
      ],
      correctIndex: 1,
      hint: "Dalam musyawarah Sila ke-4, kita tidak boleh memaksakan kehendak dan harus menghormati keputusan bersama.",
      explanation: "Menerima dan melaksanakan hasil keputusan musyawarah dengan lapang dada adalah pengamalan utama Sila ke-4 (Kepala Banteng)."
    },
    {
      id: 14,
      silaId: 5,
      category: "Pengamalan Sila 5",
      image: "assets/images/sila-5-padi-kapas.jpg",
      question: "Manakah di bawah ini yang merupakan contoh pengamalan Sila ke-5 bersimbol Padi dan Kapas?",
      options: [
        "Berdoa sebelum tidur setiap malam",
        "Bersikap adil saat membagi tugas kelompok dan gemar menabung",
        "Mengikuti upacara bendera di halaman sekolah",
        "Memilih ketua kelas secara mufakat"
      ],
      correctIndex: 1,
      hint: "Sila ke-5 menekankan sikap adil kepada semua orang serta hidup hemat demi kesejahteraan bersama!",
      explanation: "Bersikap adil, tidak boros, dan rajin menabung mencerminkan nilai Keadilan Sosial bagi Seluruh Rakyat Indonesia (Sila ke-5)."
    },
    {
      id: 15,
      silaId: 0,
      category: "Warna & Semboyan Pancasila",
      image: "assets/images/bg-kingdom.jpg",
      question: "Semboyan 'Bhinneka Tunggal Ika' pada pita yang dicengkeram kaki Garuda Pancasila memiliki arti...",
      options: [
        "Bersatu dalam satu bahasa daerah saja",
        "Berbeda-beda tetapi tetap satu jua",
        "Maju bersama tanpa mengenal batas",
        "Damai di langit dan di daratan"
      ],
      correctIndex: 1,
      hint: "Semboyan ini berasal dari Kitab Sutasoma yang mengajarkan persatuan dalam perbedaan!",
      explanation: "Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular, yang berarti 'Berbeda-beda tetapi tetap satu jua'."
    }
  ]
};
