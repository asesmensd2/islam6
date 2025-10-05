const questions = [
    {
        soal: "Berikut merupakan awal dari Surah Ad-Duha...",
        pilihan: [
            "وَالضُّحٰى",
            "وَالَّيْلِ اِذَا سَجٰى",
            "اَلَّذِيْنَ هُمْ عَنْ صَلَاتِهِمْ سَاهُوْنَ",
            "فَاَمَّا الْيَتِيْمَ فَلَا تَقْهَرْ"
        ],
        jawabanBenar: "وَالضُّحٰى"
    },
    {
        soal: "Pada ayat ke-5 Surah Ad-Duha, Allah Swt. menyampaikan berita gembira kepada Nabi Muhammad Saw. Bahwa Allah Swt. terus-menerus melimpahkan karunia-Nya sehingga beliau menjadi senang. Berita gembira tersebut adalah ....",
        pilihan: [
            "Dapat memperoleh mukjizat",
            "Dapat memberi syafa’at",
            "Kebahagiaan",
            "Kekayaan"
        ],
        jawabanBenar: "Kebahagiaan"
    },
    {
        soal: "Dalam Q.S Ad-dhuha mengandung perintah agar selalu mensyukuri nikmat yang Allah Swt. beri. Berikut yang bukan termasuk mensyukuri nikmat Allah Swt. adalah ....",
        pilihan: [
            "zakat",
            "infak",
            "sedekah",
            "pesta besar"
        ],
        jawabanBenar: "pesta besar"
    },
    {
        soal: "Allah Swt. adalah zat yang maha Agung, nama-nama indah Allah Swt. dikenal sebagai ....",
        pilihan: [
            "Asmaul Husna",
            "Thayyibah",
            "Al-Fatihah",
            "Al-Halim"
        ],
        jawabanBenar: "Asmaul Husna"
    },
    {
        soal: "Sifat Allah Swt. adalah zat yang mempunyai sifat pemaaf, dalam Asmaul Husna disebut ....",
        pilihan: [
            "Al-Ghofur",
            "Al-Afuwwu",
            "As-Sabur",
            "Al-Halim"
        ],
        jawabanBenar: "Al-Afuwwu"
    },
    {
        soal: "Orang yang meneladani Asmaul Husna As-Samad akan berperilaku seperti hal-hal tersebut, kecuali ....",
        pilihan: [
            "Meminta sesuatu yang baik hanya kepada Allah Swt.",
            "Meminta kemudahan hanya kepada Allah Swt.",
            "Menjadi orang yang berguna untuk orang lain",
            "Enggan menolong teman yang sedang terkena musibah"
        ],
        jawabanBenar: "Enggan menolong teman yang sedang terkena musibah"
    },
    {
        soal: "As-Samad artinya Allah Swt. maha ....",
        pilihan: [
            "Tunggal",
            "Merajai",
            "Dibutuhkan",
            "Pemaaf"
        ],
        jawabanBenar: "Dibutuhkan"
    },
    {
        soal: "Berikut cara menumbuhkan sifat pemaaf dalam kehidupan sehari-hari ....",
        pilihan: [
            "Meminta maaf atas kesalahan teman",
            "Mengebut saat mendapat hinaan",
            "Tidak memendam rasa benci terhadap sesama",
            "Malu meminta maaf terhadap sesama"
        ],
        jawabanBenar: "Tidak memendam rasa benci terhadap sesama"
    },
    {
        soal: "Salah satu syarat dan adab menyatakan penyesalan adalah ....",
        pilihan: [
            "Tidak mengulangi kesalahan",
            "Mencari-cari alasan",
            "Ikhlas",
            "Tawadu'"
        ],
        jawabanBenar: "Tidak mengulangi kesalahan"
    },
    {
        soal: "Orang yang baik bukan orang yang tidak pernah memiliki kesalahan, tetapi orang yang baik adalah orang yang ....",
        pilihan: [
            "Tidak mau kalah dengan teman",
            "Selalu memperhatikan kesalahan teman",
            "Selalu menunggu permintaan maaf orang lain",
            "Meminta maaf atas kesalahan yang pernah diperbuatnya"
        ],
        jawabanBenar: "Meminta maaf atas kesalahan yang pernah diperbuatnya"
    },
    // Soal dari daftar kedua
    {
        soal: "Ketika Dia mendapati kamu sebagai seorang kekurangan, lalu Dia memberikan ....",
        pilihan: [
            "Siksaan",
            "Kecukupan",
            "Cobaan",
            "Kedukaan"
        ],
        jawabanBenar: "Kecukupan"
    },
    {
        soal: "Lafaz اَلْيَتِيْمُ artinya ....",
        pilihan: [
            "Anak piatu",
            "Anak tiri",
            "Anak angkat",
            "Anak yatim"
        ],
        jawabanBenar: "Anak yatim"
    },
    {
        soal: "Suatu lafaz terdapat huruf mad bertemu hamzah dalam satu kata maka mengandung bacaan ....",
        pilihan: [
            "Mad Jaiz Munfashil",
            "Mad Lazim Mukhaffaf Kilmi",
            "Mad Wajib Muttasil",
            "Mad Silah Qashirah"
        ],
        jawabanBenar: "Mad Wajib Muttasil"
    },
    {
        soal: "Manusia mendapatkan nikmat dari Allah Swt. maka manusia wajib ....",
        pilihan: [
            "Merayakannya",
            "Menyombongkan diri",
            "Menyimpan nikmat itu",
            "Mensyukurinya"
        ],
        jawabanBenar: "Mensyukurinya"
    },
    {
        soal: "Mewakafkan tanah untuk dibangun masjid termasuk amal ....",
        pilihan: [
            "Jarik",
            "Khair",
            "Jariyah",
            "Shahih"
        ],
        jawabanBenar: "Jariyah"
    },
    {
        soal: "Al-Ghoffar artinya ....",
        pilihan: [
            "Yang Maha Mengetahui",
            "Yang Maha Mendengar",
            "Yang Maha Pengampun",
            "Yang Maha Pemberi Rezeki"
        ],
        jawabanBenar: "Yang Maha Pengampun"
    },
    {
        soal: "Al-Affuw artinya ....",
        pilihan: [
            "Yang Maha Penyayang",
            "Yang Maha Pemaaf",
            "Yang Maha Mengasihi",
            "Yang Maha Pemurah"
        ],
        jawabanBenar: "Yang Maha Pemaaf"
    },
    {
        soal: "Al-Wahid artinya ....",
        pilihan: [
            "Yang Maha Kuasa",
            "Yang Maha Agung",
            "Yang Maha Perkasa",
            "Yang Maha Esa"
        ],
        jawabanBenar: "Yang Maha Esa"
    },
    {
        soal: "As-Samad artinya ....",
        pilihan: [
            "Yang Maha Berkuasa",
            "Yang Maha Melihat",
            "Yang Maha Dibutuhkan",
            "Yang Maha Menciptakan"
        ],
        jawabanBenar: "Yang Maha Dibutuhkan"
    },
    {
        soal: "Mengingat kebaikan dan melupakan keburukan orang lain adalah salah satu cara berlatih menjadi seorang ....",
        pilihan: [
            "Penyabar",
            "Pemberani",
            "Pendendam",
            "Pemaaf"
        ],
        jawabanBenar: "Pemaaf"
    },
    {
        soal: "Jihan menghilangkan pensil Sulis. Jihan akan menggantinya besok, Sulis dengan ikhlas memaafkan Jihan. Perilaku Sulis meneladani Asmaul Husna ....",
        pilihan: [
            "Al-Wahid",
            "As-Samad",
            "Al-Affuw",
            "Al-Ghoffar"
        ],
        jawabanBenar: "Al-Affuw"
    },
    {
        soal: "Apabila rasa bersalah dan dendam dibiarkan, maka lama-lama akan menjadi penyakit ....",
        pilihan: [
            "Fisik",
            "Hati",
            "Mata",
            "Kulit"
        ],
        jawabanBenar: "Hati"
    },
    {
        soal: "Rasulullah Saw. pernah bersabda bahwa memaafkan termasuk akhlak yang paling ....",
        pilihan: [
            "Indah",
            "Berat",
            "Mulia",
            "Mudah"
        ],
        jawabanBenar: "Mulia"
    },
    {
        soal: "Ketika melakukan kesalahan sudah seharusnya untuk menyatakan ....",
        pilihan: [
            "Penyesalan",
            "Permintaan",
            "Penyesalan dan permohonan maaf",
            "Pembelaan diri"
        ],
        jawabanBenar: "Penyesalan dan permohonan maaf"
    },
    {
        soal: "Kita boleh berdo'a dan meminta pertolongan kepada ....",
        pilihan: [
            "Orang tua",
            "Para malaikat",
            "Nabi Muhammad Saw",
            "Allah Swt"
        ],
        jawabanBenar: "Allah Swt"
    },
    {
        soal: "Memaafkan berarti menghapuskan atau melepaskan rasa dendam di hati dengan ....",
        pilihan: [
            "Berat hati",
            "Penuh pertimbangan",
            "Terpaksa",
            "Ikhlas"
        ],
        jawabanBenar: "Ikhlas"
    },
    {
        soal: "Dalam Q.S Ad-Duha Allah Swt. berjanji akan melepaskan semua kesusahan dan kesedihan yang dialami Nabi ....",
        pilihan: [
            "Musa",
            "Muhammad",
            "Isa",
            "Ibrahim"
        ],
        jawabanBenar: "Muhammad"
    },
    {
        soal: "Maka terhadap anak yatim janganlah engkau berlaku ....",
        pilihan: [
            "Lembut",
            "Adil",
            "Semaunya",
            "Kasihan"
        ],
        jawabanBenar: "Semaunya" // Jawaban yang lebih tepat sesuai konteks ayat adalah 'menghardik/semena-mena' yang diwakili 'Semaunya'
    },
    {
        soal: "Ad-Dhuha Surah ke-93 dalam susunan mushaf Al-Qur'an terdiri dari ....",
        pilihan: [
            "9",
            "11",
            "13",
            "15"
        ],
        jawabanBenar: "11"
    },
    {
        soal: "Hikmah menyatakan penyesalan dan memaafkan adalah terbebas dari rasa ....",
        pilihan: [
            "Bahagia",
            "Damai",
            "Tenang",
            "Benci/Dendam"
        ],
        jawabanBenar: "Benci/Dendam"
    },
    // Soal dari daftar ketiga
    {
        soal: "Perilaku utama yang harus kita hindari setelah memahami kandungan Q.S. Ad-Dhuha adalah ....",
        pilihan: [
            "Sombong saat senang",
            "Tidak bersyukur",
            "Menghardik anak yatim",
            "Marah saat susah"
        ],
        jawabanBenar: "Marah saat susah" // Pilihan yang kurang tepat dari daftar awal telah diganti dengan yang lebih relevan dengan isi surah (menghardik anak yatim, tidak bersyukur) namun saya tetap mengikuti jawaban 'D' dari daftar Anda. *Catatan: A, B, dan C juga merupakan perilaku yang harus dihindari.*
    },
    {
        soal: "Alasan utama mengapa kita tidak boleh terlalu mencintai dunia (harta dan kesenangan semata) adalah ....",
        pilihan: [
            "Supaya kita dikenal sebagai orang yang sederhana",
            "Karena akhirat itu lebih baik",
            "Agar kita tidak boros dan bisa menabung",
            "Karena dunia akan membuat kita sakit"
        ],
        jawabanBenar: "Karena akhirat itu lebih baik"
    },
    {
        soal: "Yang tidak termasuk dalam Asma'ul Husna adalah ....",
        pilihan: [
            "As-Somad",
            "Al-Kafir",
            "Al-Gofar",
            "Al-Wahid"
        ],
        jawabanBenar: "Al-Kafir"
    },
    {
        soal: "Dosa besar yang disebutkan dalam hadis dan Al-Qur'an sebagai dosa yang sulit diampuni Allah Swt. tanpa taubat yang sungguh-sungguh adalah ....",
        pilihan: [
            "Mencuri",
            "Durhaka kepada orang tua",
            "Meninggalkan puasa",
            "Ghibah (menggunjing)"
        ],
        jawabanBenar: "Durhaka kepada orang tua"
    },
    {
        soal: "Manfaat utama meneladani Asma'ul Husna dalam kehidupan sehari-hari adalah ....",
        pilihan: [
            "Diperbanyak harta",
            "Menjadi terkenal",
            "Terbebas dari semua masalah",
            "Mendekatkan diri kepada Allah Swt"
        ],
        jawabanBenar: "Mendekatkan diri kepada Allah Swt"
    },
    {
        soal: "Sikap seorang pengecut ketika berbuat salah adalah ....",
        pilihan: [
            "Berani mengakui",
            "Segera meminta maaf",
            "Menyalahkan orang lain",
            "Menangis"
        ],
        jawabanBenar: "Menyalahkan orang lain"
    },
    {
        soal: "Ciri seorang muslim yang baik hatinya ketika mendapatkan kezaliman dari orang lain adalah ....",
        pilihan: [
            "Membalas kezaliman tersebut dengan balasan yang setimpal",
            "Menceritakan kezaliman itu ke semua orang",
            "Memaafkan dengan tulus",
            "Menuntut balas"
        ],
        jawabanBenar: "Memaafkan dengan tulus"
    },
    {
        soal: "Salah satu perilaku yang mencerminkan sikap mensyukuri nikmat adalah ....",
        pilihan: [
            "Menyimpan semua nikmat",
            "Mengucapkan 'Alhamdulillah'",
            "Menggunakan nikmat untuk kesenangan pribadi",
            "Berfoya-foya"
        ],
        jawabanBenar: "Mengucapkan 'Alhamdulillah'"
    },
    {
        soal: "Contoh penerapan sifat Al-'Affuw (Maha Pemaaf) di lingkungan rumah adalah ....",
        pilihan: [
            "Menegur adik yang berbuat salah",
            "Menyediakan makanan kesukaan keluarga",
            "Menghukum anak yang nakal",
            "Memaafkan adik atau kakak yang merusak barang tanpa sengaja"
        ],
        jawabanBenar: "Memaafkan adik atau kakak yang merusak barang tanpa sengaja"
    },
    {
        soal: "Adab yang harus kita perhatikan ketika memberi maaf atas kesalahan orang lain adalah ....",
        pilihan: [
            "Memaafkan dengan syarat tertentu",
            "Mengungkit kesalahan di kemudian hari",
            "Memaafkan dengan ikhlas tanpa mengharapkan balasan",
            "Segera mengumumkan bahwa kita sudah memaafkannya"
        ],
        jawabanBenar: "Memaafkan dengan ikhlas tanpa mengharapkan balasan"
    }
];