// 1. Data 68 Alat/Barang dari Buku Inventaris Lab Fisika Dasar UNSIL
const inventarisPDF = [
    { no: 1, kode: "FME-001-05A", nama: "Jangka sorong (skala 0,05 mm)", kategori: "Mekanika (FME)", spesifikasi: "Jangka sorong 200 mm, Skala 0,05 mm, Akurasi ± 0,05 mm", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 2, kode: "FME-001-05B", nama: "Jangka sorong (skala 0,02 mm)", kategori: "Mekanika (FME)", spesifikasi: "Jangka sorong 200 mm, Skala 0,02 mm, Akurasi ± 0,02 mm", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 3, kode: "FME-002-05", nama: "Mikrometer sekrup", kategori: "Mekanika (FME)", spesifikasi: "Ukuran: 0-25 mm, Akurasi: 0,01 mm", baik: 7, rusak: 1, satuan: "Buah", tglMasuk: "Maret 2022", ket: "1 Rusak Ringan", dipinjam: 0, foto: "" },
    { no: 4, kode: "FME-003-05", nama: "Neraca Ohaus 4 lengan", kategori: "Mekanika (FME)", spesifikasi: "Dilengkapi piringan/cawan dengan peredam magnetik, Kapasitas 311 g, Ketelitian 0,1 g", baik: 5, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 5, kode: "FME-004-004", nama: "Neraca Ohaus 3 lengan", kategori: "Mekanika (FME)", spesifikasi: "Kapasitas 2610 g, Ketelitian 0,1 g, Peredam magnetik & penyetel nol, Anak timbangan", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 6, kode: "FME-005-01", nama: "Stopwatch analog", kategori: "Mekanika (FME)", spesifikasi: "Merek: Diamont, 1/5 Second Recorder, 60s/30m, 13 jewels, Brass Chromium-plated", baik: 2, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 7, kode: "FME-006-05", nama: "Alat ukur sentripetal", kategori: "Mekanika (FME)", spesifikasi: "Dimensi: 15 cm x D12,1 cm", baik: 5, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 8, kode: "FME-007-04", nama: "Timbangan digital", kategori: "Mekanika (FME)", spesifikasi: "Ketelitian 0,1 g, Kapasitas maks 3000 g, Baki, 2x AAA, Auto off 60s, LED, 12,5x19 cm", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 9, kode: "FME-010-04", nama: "Sensor timbangan digital", kategori: "Mekanika (FME)", spesifikasi: "Kapasitas maksimal: 5 kg", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "2022", ket: "", dipinjam: 0, foto: "" },
    { no: 10, kode: "FSC-001-04", nama: "Gelas kimia 250 ml", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Cylinder 250 mL, Bahan: kaca Borosilikat (Pyrex)", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 11, kode: "FSC-002-04", nama: "Gelas kimia 100 ml", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Cylinder 100 mL, Bahan: kaca Borosilikat (Pyrex)", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 12, kode: "FSC-003-05", nama: "Tabung Viskositas", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Tabung Plexiglass 56x680 mm, Skala 0-64 cm, Dudukan 140 mm, Bola Uji, Sendok", baik: 4, rusak: 1, satuan: "Buah", tglMasuk: "Maret 2023", ket: "Skala luntur", dipinjam: 0, foto: "" },
    { no: 13, kode: "FET-001-04", nama: "Osiloskop Dual Channel", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Material ABS, 7 Inch LCD 800x480, 100 MHz x 2, 2 saluran, 50mV/div-500V/div", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 14, kode: "FET-001-01", nama: "Eduscope 3000", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Merek: Pudak Scientific, TFT-LCD 8 inci 800x600, 2 kanal, 250 MS/s, 10.000 titik", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "2024", ket: "", dipinjam: 0, foto: "" },
    { no: 15, kode: "FET-007-10", nama: "Multimeter digital", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Display LCD 6000 counts, Auto Ranging, ABS/PVC, 130x65x32 mm", baik: 18, rusak: 0, satuan: "Buah", tglMasuk: "2025", ket: "", dipinjam: 0, foto: "" },
    { no: 16, kode: "FET-003-04", nama: "Multimeter analog", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Merek: Sunwa, Ukuran: 160x129x42 mm, Tegangan DC/AC, Arus DC", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 17, kode: "FET-004-02", nama: "Arduino Uno R3 Starter Kit Learning", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Paket pembelajaran mikrokontroler Arduino Uno R3", baik: 1, rusak: 0, satuan: "Kit", tglMasuk: "2022", ket: "", dipinjam: 0, foto: "" },
    { no: 18, kode: "FET-005-02", nama: "Arduino Sensor Kit", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "37 sensor kit", baik: 1, rusak: 0, satuan: "Kit", tglMasuk: "2022", ket: "", dipinjam: 0, foto: "" },
    { no: 19, kode: "FET-006-02", nama: "Starter Kit Learning Kit Robotdyn Uno R3", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Uno R3 ATmega328, Breadboard, Kabel MicroUSB, LED RGB/Merah/Hijau/Biru, Buzzer", baik: 2, rusak: 0, satuan: "Kit", tglMasuk: "2022", ket: "", dipinjam: 0, foto: "" },
    { no: 20, kode: "FPT-001-01", nama: "Teleskop Starsense Explorer LT 80AZ", kategori: "Optika & Astronomi (FPT)", spesifikasi: "80mm Refraktor, Focal Length 900mm (f/11), Eyepiece 25mm & 10mm, Barlow 2x, Tripod", baik: 0, rusak: 1, satuan: "Buah", tglMasuk: "Februari 2024", ket: "Ada kerangka yang patah", dipinjam: 0, foto: "" },
    { no: 21, kode: "FAL-001-04", nama: "Mata solder dekko", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Mata dekko 100 Watt, Panjang 84 mm, Diameter 6,8 mm, Long life tip", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 22, kode: "FAL-002-08", nama: "Solder", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Merek: Dekko, 25-80 W, 240 V", baik: 6, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 23, kode: "FAL-003-07", nama: "Penghisap solder", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Model: DS-200, Panjang 330 mm, Diameter 23 mm", baik: 7, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 24, kode: "FAL-004-05", nama: "Stand solder", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Bahan Logam, Ukuran dasar 130x87x17 mm, Spons 50x35 mm, Berat 177 g", baik: 5, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 25, kode: "FAL-005-04", nama: "Signal generator", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "1Hz - 1MHz, Output Max 5Vp-p, Sine/Triangular/Square/Pulse, 220VAC", baik: 4, rusak: 0, satuan: "Pack", tglMasuk: "Februari 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 26, kode: "FME-KM-04", nama: "Kit Mekanika", kategori: "Mekanika (FME)", spesifikasi: "Merek: Pudak Scientific", baik: 4, rusak: 0, satuan: "Kit", tglMasuk: "Desember 2019", ket: "", dipinjam: 0, foto: "" },
    { no: 27, kode: "FEM-KL-004", nama: "Kit Listrik dan Magnet", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Merek: Pudak Scientific", baik: 4, rusak: 0, satuan: "Kit", tglMasuk: "Desember 2019", ket: "", dipinjam: 0, foto: "" },
    { no: 28, kode: "FPT-KO-004", nama: "Kit Optik", kategori: "Optika & Astronomi (FPT)", spesifikasi: "Merek: Pudak Scientific", baik: 4, rusak: 0, satuan: "Kit", tglMasuk: "Desember 2019", ket: "", dipinjam: 0, foto: "" },
    { no: 29, kode: "FME-KB-04", nama: "Kit Bidang miring", kategori: "Mekanika (FME)", spesifikasi: "Merek: Pudak Scientific", baik: 3, rusak: 1, satuan: "Buah", tglMasuk: "Maret 2023", ket: "Busur patah (1 unit)", dipinjam: 0, foto: "" },
    { no: 30, kode: "FGE-KGT-004", nama: "Kit Gelombang dan Termodinamika", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Merek: Pudak Scientific", baik: 4, rusak: 0, satuan: "Kit", tglMasuk: "Desember 2019", ket: "", dipinjam: 0, foto: "" },
    { no: 31, kode: "FGE-RT-004", nama: "Ripple Tank", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Merek: Pudak Scientific", baik: 4, rusak: 0, satuan: "Kit", tglMasuk: "Desember 2019", ket: "Kebocoran pada tank", dipinjam: 0, foto: "" },
    { no: 32, kode: "FPT-002-02", nama: "Teleskop Astronomi", kategori: "Optika & Astronomi (FPT)", spesifikasi: "Fokus 800mm, Objektif 60mm, 40-200x, Refraktor, Eyepiece SR4/H12/H20, Barlow 3x", baik: 2, rusak: 0, satuan: "Buah", tglMasuk: "September 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 33, kode: "FET-002-01", nama: "Catu Daya GSE 100", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Ukuran 265x155x214 mm, Input 110/220 VAC, Output 3/6/9/12 V", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "Desember 2019", ket: "", dipinjam: 0, foto: "" },
    { no: 34, kode: "FET-002-04", nama: "Power Supply GSE 105", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Ukuran 265x155x214 mm, Input 110/220 VAC, Output 2/4/6/8/10/12 V", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "-", ket: "", dipinjam: 0, foto: "" },
    { no: 35, kode: "MP-001-14", nama: "VR Box", kategori: "Optika & Astronomi (FPT)", spesifikasi: "Audio Jack 3,5mm, iOS/Android, ABS, Lensa 42mm, Sudut pandang 120°", baik: 14, rusak: 0, satuan: "Buah", tglMasuk: "Februari 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 36, kode: "FPA-002-01", nama: "Alat sistem Radiasi Termal", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Merek: Pudak Scientific", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "Februari 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 37, kode: "FME-008-01", nama: "Momen Inersia", kategori: "Mekanika (FME)", spesifikasi: "Bola Pejal, Silinder Pejal/Berongga, Cakram, Kerucut, Gerbang Cahaya, Pewaktu AT-01", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "Februari 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 38, kode: "FSC-004-02", nama: "Gelas kimia 10 ml", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Cylinder 10 mL, Bahan: kaca Borosilikat (Pyrex)", baik: 2, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 39, kode: "FSC-005-02", nama: "Gelas kimia 25 ml", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Cylinder 25 mL, Bahan: kaca Borosilikat (Pyrex)", baik: 2, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 40, kode: "FSC-006-02", nama: "Gelas kimia 50 ml", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Cylinder 50 mL, Bahan: kaca Borosilikat (Pyrex)", baik: 2, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 41, kode: "FPA-001-04", nama: "Termometer", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Kaca Pyrex Borosilikat tahan panas, diameter ±6 mm, panjang 300 mm", baik: 8, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 42, kode: "FME-009-04", nama: "Dinamometer", kategori: "Mekanika (FME)", spesifikasi: "Panjang 20 cm, Lebar 2,5 cm, Tinggi 2,5 cm, Netto 65 gram", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 43, kode: "FGE-001-01", nama: "Tabung resonansi", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Merek: Pudak Scientific (tabung resonansi, frekuensi generator, sound level meter)", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "Februari 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 44, kode: "FSG-001-01", nama: "Gas Ideal", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Merek: Pudak Scientific", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "Februari 2024", ket: "", dipinjam: 0, foto: "" },
    { no: 45, kode: "FME-008-04", nama: "Busur", kategori: "Mekanika (FME)", spesifikasi: "Alat ukur sudut praktikum mekanika", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2022", ket: "", dipinjam: 0, foto: "" },
    { no: 46, kode: "FET-008-04", nama: "Signal generator Dual Channel", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Generator sinyal 2 kanal", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 47, kode: "FSC-007-04", nama: "Corong kaca", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Corong kaca laboratorium", baik: 4, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2023", ket: "", dipinjam: 0, foto: "" },
    { no: 48, kode: "FET-006-05", nama: "Galvanometer", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Alat ukur arus listrik lemah", baik: 5, rusak: 0, satuan: "Buah", tglMasuk: "2025", ket: "", dipinjam: 0, foto: "" },
    { no: 49, kode: "FPT-004-01", nama: "Kamera Sony A6400", kategori: "Optika & Astronomi (FPT)", spesifikasi: "Kamera dokumentasi & eksperimen optika", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "November 2025", ket: "", dipinjam: 0, foto: "" },
    { no: 50, kode: "FPT-003-01", nama: "Seestar", kategori: "Optika & Astronomi (FPT)", spesifikasi: "Smart Telescope observasi astronomi", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "November 2025", ket: "", dipinjam: 0, foto: "" },
    { no: 51, kode: "FMD-001-01", nama: "Thermoelectric Effect", kategori: "Fisika Modern (FMD)", spesifikasi: "Set eksperimen efek termoelektrik (Seebeck/Peltier)", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "Desember 2025", ket: "", dipinjam: 0, foto: "" },
    { no: 52, kode: "FMD-002-01", nama: "Millikan Oil Drop", kategori: "Fisika Modern (FMD)", spesifikasi: "Set percobaan tetes minyak Millikan", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "Desember 2025", ket: "", dipinjam: 0, foto: "" },
    { no: 53, kode: "FME-011-02", nama: "Spacerail", kategori: "Mekanika (FME)", spesifikasi: "Set lintasan mekanika kekekalan energi", baik: 2, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "", dipinjam: 0, foto: "" },
    { no: 54, kode: "FPA-003-04", nama: "Musschenbroek", kategori: "Gelombang & Termodinamika (FGE/FPA)", spesifikasi: "Alat uji muai panjang logam", baik: 4, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "Panjang jarum tidak sama", dipinjam: 0, foto: "" },
    { no: 55, kode: "TKT-004-01", nama: "Gergaji Multifungsi", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Merek: Goto, Material Platinum, Ukuran 29,3 x 18,7 x 5,4 cm", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "", dipinjam: 0, foto: "" },
    { no: 56, kode: "FES-001-05", nama: "Elektroskop", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Merek: Pudak Scientific, Aluminium & landasan plastik, Socket 4mm, Skala 0-90°", baik: 5, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 57, kode: "FET-009-01", nama: "Audiogenerator", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "10Hz~1MHz (5 ranges), Output ≥10Vp-p, Power 220V AC, Berat 3,5 Kg", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 58, kode: "FME-007-01", nama: "Timbangan Presisi", kategori: "Mekanika (FME)", spesifikasi: "Maks 500 g, Readability 0,001 g, LCD backlight, ABS & strain sensor, 20x26x14 cm", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 59, kode: "TKT-001-01", nama: "Mesin Bor & Dudukan", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Perangkat bor dan stand workshop laboratorium", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "", dipinjam: 0, foto: "" },
    { no: 60, kode: "TKT-002-01", nama: "Cordless Screwdriver IRCS362", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Baterai Li-ion 3,6V 1500mAh, 200 rpm, Torsi 3mm, Dimensi 18x5,5x15,5 cm", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "Maret 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 61, kode: "FCA-001-01", nama: "Luxmeter", kategori: "Optika & Astronomi (FPT)", spesifikasi: "Alat ukur intensitas pencahayaan", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "April 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 62, kode: "TKT-003-01", nama: "Maxb Set 77 Pcs Obeng Presisi", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Dimensi 20x12x3 cm, Berat 0,49 kg, 1 ratchet screwdriver", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "", dipinjam: 0, foto: "" },
    { no: 63, kode: "TKT-005-01", nama: "Krisbow Set 28 Pcs Perkakas Mekanik", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Kunci kombinasi, bit obeng, tang, palu kambing, kunci inggris, case HDPE", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "Tester dan perekat tidak ada", dipinjam: 0, foto: "" },
    { no: 64, kode: "FAL-007-01", nama: "Aneng SL103-25 Solder Digital Kit Set", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "Adjustable Temperature Original Set", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "-", ket: "", dipinjam: 0, foto: "" },
    { no: 65, kode: "TKT-007-01", nama: "Authentic Mesin Laser Cutting Akrilik", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "SCULPFUN S9 + saklar batas, Area 410x420 mm, Akurasi 0,01mm, Laser 455nm", baik: 1, rusak: 0, satuan: "Buah", tglMasuk: "April 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 66, kode: "FAL-006-10", nama: "Adaptor Adjustable DC", kategori: "Elektronika & Listrik (FET/FEM)", spesifikasi: "Input 100-240VAC, Output 3-24VDC 3A, Built-in Voltmeter Display", baik: 10, rusak: 0, satuan: "Buah", tglMasuk: "April 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 67, kode: "TKT-008-01", nama: "Alat Kikir", kategori: "Alat Gelas & Penunjang (FSC/FAL/TKT)", spesifikasi: "High carbon steel, Dimensi 39x10x2 cm, Paket lengkap berbagai profil kikir", baik: 1, rusak: 0, satuan: "Set", tglMasuk: "April 2026", ket: "", dipinjam: 0, foto: "" },
    { no: 68, kode: "FME-012-06", nama: "Stopwatch Digital", kategori: "Mekanika (FME)", spesifikasi: "Ukuran 79x64x20 mm, Netto 43g, Baterai LR44, Bahan Plastik HDPE", baik: 6, rusak: 0, satuan: "Set", tglMasuk: "April 2026", ket: "", dipinjam: 0, foto: "" }
];

// 2. Data 61 Bahan Habis Pakai (BHP) dari File Excel Inventaris BHP Update Maret 2026
const inventarisBHPExcel = [
    { no: 1, kode: "BHP 01 01", nama: "Kapasitor Keramik", jumlahTotal: "268", spesifikasi: "1pf (10), 5pf (10), 5,6pf (10), 15pf (10), 20pf (10), 22pf (10), 101pf (10), 102pf (10), 104pf (10), 221pf (10), 10pf (10), 30pf (10), 331pf (10), 471pf (10), 473pf (10), 681pf (10), 103pf (10), 222pf (10), 472pf (10), 223pf (10), 332pf (10), 33pf (30), 11 nf (10), 39pf (8), 47pf (10)" },
    { no: 2, kode: "BHP 01 02", nama: "Kapasitor Elco", jumlahTotal: "175", spesifikasi: "16V 220UF (20), 16V 330UF (18), 16V 470UF (20), 50V 2,2UF (20), 50V 4,7UF (18), 50V 3,3UF (20), 25V 33UF (20), 25V 47UF (12), 16V 100UF (20), 16V 10UF (7), 50V 1UF (17), 50V 10UF (7), 25V 22UF (14)" },
    { no: 3, kode: "BHP 02 01", nama: "Dioda 1N4007", jumlahTotal: "50", spesifikasi: "-" },
    { no: 4, kode: "BHP 02 02", nama: "Dioda Zener IN474", jumlahTotal: "58", spesifikasi: "Bahan Silikon 1W, 22V" },
    { no: 5, kode: "BHP 03", nama: "Resistor dengan gelang warna", jumlahTotal: "938", spesifikasi: "1/2W: 2k7 (30), 4k7 (30), 680k (20), 12Ω–820k (10/nilai); 1/4W: 1k7–1k (20/nilai), 68k (19), 150k (19), 470Ω (19), 270k (18), 680Ω (18), 330Ω (17), 20k (14), 200Ω (13)" },
    { no: 6, kode: "BHP 04", nama: "Transistor NPN/PNP Silicon", jumlahTotal: "480 bh", spesifikasi: "9012, 9013, 9014, 9015, 8050, 8550, 2222, 3904, 3906, A1015, C1815, C945, 5401, 5551, BC327, BC337, BC517, BC547, BC548, BC549, BC550, BC556, BC557, BC558" },
    { no: 7, kode: "BHP 05", nama: "Induktor", jumlahTotal: "24", spesifikasi: "10 mH (8), 470uH (8), 33uH (8)" },
    { no: 8, kode: "BHP 06 01", nama: "LDR GL5516 5mm Photoresistor", jumlahTotal: "20", spesifikasi: "Model GL5516, Max 150V DC, 90mW, Diameter 5mm, Spectral peak 540nm, Bright 5-10KOhm, Dark 0.5M" },
    { no: 9, kode: "BHP 06 02", nama: "Potensiometer 1k", jumlahTotal: "7", spesifikasi: "1K OHM Linear Taper Rotary Potentiometer, Top Adjustment, 1/2W, Linear (B), Shaft 6mm" },
    { no: 10, kode: "BHP 06 03", nama: "Potensiometer 2k", jumlahTotal: "10", spesifikasi: "2K OHM Linear Taper Rotary Potentiometer, Top Adjustment, 1/2W, Linear (B), Base 16mm" },
    { no: 11, kode: "BHP 06 04", nama: "Potensiometer 5k", jumlahTotal: "10", spesifikasi: "5K OHM Linear Taper Rotary Potentiometer, Top Adjustment, 1/2W, Linear (B), Base 16mm" },
    { no: 12, kode: "BHP 06 05", nama: "Potensiometer 10k", jumlahTotal: "10", spesifikasi: "10K OHM Linear Taper Rotary Potentiometer, Top Adjustment, 1/2W, Linear (B)" },
    { no: 13, kode: "BHP 06 06", nama: "Potensiometer 100k", jumlahTotal: "6", spesifikasi: "100K OHM Linear Taper Rotary Potentiometer" },
    { no: 14, kode: "BHP 07 01", nama: "Jumper male to female", jumlahTotal: "40 bh", spesifikasi: "Panjang 20 mm, 120 mm, 160 mm, 200 mm" },
    { no: 15, kode: "BHP 07 02", nama: "Jumper male to male", jumlahTotal: "40 bh", spesifikasi: "Panjang 20 mm, 120 mm, 160 mm, 200 mm" },
    { no: 16, kode: "BHP 08 01", nama: "Rocker Switch SPST KCD110 2 pin Saklar Gepeng", jumlahTotal: "6", spesifikasi: "Rating AC 250V 2A/6A, 2 pin, 22x10mm (Saklar Gepeng On/Off)" },
    { no: 17, kode: "BHP 08 02", nama: "Rocker Switch 3A Kotak 3 Pin Hitam", jumlahTotal: "6", spesifikasi: "Voltage 12V - 250V / 3A, SPDT, ukuran 15mm x 10mm" },
    { no: 18, kode: "BHP 09", nama: "Relay HRS2H-S-DC12V PCB 8 Pin DPDT", jumlahTotal: "10", spesifikasi: "Ukuran 20mm x 10mm x 11mm, Coil 12V DC, Max Current 2A, 8 Pin DPDT" },
    { no: 19, kode: "BHP 10", nama: "Trafo ferit EE25", jumlahTotal: "20", spesifikasi: "Panjang 25.47mm, lebar 6.35mm, tinggi 10.08mm, Ae = 38.8 cm², Le = 49.2 cm" },
    { no: 20, kode: "BHP 11 01", nama: "Pin Male Header", jumlahTotal: "10 bh", spesifikasi: "40 Pin Single Row Strip" },
    { no: 21, kode: "BHP 12 01", nama: "Timah Solder", jumlahTotal: "2 bh", spesifikasi: "Timah Tin Lead 200g 1mm Flux 2.0%, Wire 1,0 mm" },
    { no: 22, kode: "BHP 12 02", nama: "Lotfett Obat Solder Pasta Solder", jumlahTotal: "2 bh", spesifikasi: "50 gram" },
    { no: 23, kode: "BHP 14", nama: "Kapas", jumlahTotal: "2 kg", spesifikasi: "-" },
    { no: 24, kode: "BHP 15", nama: "Glyserin", jumlahTotal: "2 lt", spesifikasi: "-" },
    { no: 25, kode: "BHP 17", nama: "MAX7219 LED DOT MATRIX MODULE", jumlahTotal: "5 bh", spesifikasi: "8x8 4-IN-1 32X8 RUNNING TEXT DISPLAY" },
    { no: 26, kode: "BHP 18", nama: "Papan Sirkuit Mini Breadboard", jumlahTotal: "5 bh", spesifikasi: "85x55 mm, titik lubang 400 buah" },
    { no: 27, kode: "BHP 19", nama: "Natrium Klorida", jumlahTotal: "1 bh", spesifikasi: "1000 g" },
    { no: 28, kode: "BHP 20", nama: "Amonium Klorida", jumlahTotal: "1 bh", spesifikasi: "1000 g" },
    { no: 29, kode: "BHP 21", nama: "Natrium Hidroksida", jumlahTotal: "1 bh", spesifikasi: "500 g" },
    { no: 30, kode: "BHP 22", nama: "Spiritus Biru", jumlahTotal: "1,5 lt", spesifikasi: "1000 mL" },
    { no: 31, kode: "BHP 23", nama: "Pita Ticker Timer", jumlahTotal: "2 bh", spesifikasi: "Lebar pita: ± 9.5 mm, Diameter 60 mm" },
    { no: 32, kode: "BHP 24", nama: "Lighter Pematik Gas", jumlahTotal: "4 bh", spesifikasi: "-" },
    { no: 33, kode: "BHP 25", nama: "Gas Robinson", jumlahTotal: "4 bh", spesifikasi: "220 gr" },
    { no: 34, kode: "BHP 26", nama: "Lem Kaca Dextone Silicone", jumlahTotal: "3 bh", spesifikasi: "70 gr" },
    { no: 35, kode: "BHP 27", nama: "Kertas Karbon", jumlahTotal: "1 bh", spesifikasi: "Single sheet isi 100/pack" },
    { no: 36, kode: "BHP 28", nama: "Milimeter Block A3", jumlahTotal: "5 bh", spesifikasi: "-" },
    { no: 37, kode: "BHP 29", nama: "Selotip Kertas", jumlahTotal: "2 bh", spesifikasi: "-" },
    { no: 38, kode: "BHP 30", nama: "Kawat Jumper", jumlahTotal: "2 bh", spesifikasi: "-" },
    { no: 39, kode: "BHP 31", nama: "Benang Nilon", jumlahTotal: "4 bh", spesifikasi: "-" },
    { no: 40, kode: "BHP 32", nama: "Serbuk Besi", jumlahTotal: "2 bh", spesifikasi: "-" },
    { no: 41, kode: "BHP 33", nama: "Baterai AAA", jumlahTotal: "12 bh", spesifikasi: "-" },
    { no: 42, kode: "BHP 34", nama: "Baterai AA", jumlahTotal: "24 bh", spesifikasi: "-" },
    { no: 43, kode: "BHP 35", nama: "Fuse Kaca 0.5A 250V", jumlahTotal: "1 kotak", spesifikasi: "Dimensi 20 mm x 5 mm" },
    { no: 44, kode: "BHP 36 01", nama: "Magnet Batang 37x8x5mm", jumlahTotal: "10 ps", spesifikasi: "1 Pasang Bar Persegi Edukasi Lab Praktikum" },
    { no: 45, kode: "BHP 36 02", nama: "Magnet Neodymium Bulat Kancing Koin Chrome Ndfeb N52", jumlahTotal: "40 bh", spesifikasi: "Ukuran besar tebal strong kuat" },
    { no: 46, kode: "BHP 36 03", nama: "Bola Magnetic Magnet Clamps Orbs", jumlahTotal: "50 bh", spesifikasi: "10mm x 5mm (diameter 10mm, tebal 5mm)" },
    { no: 47, kode: "BHP 37", nama: "Set Model Struktur Molekul Atom", jumlahTotal: "42 bh", spesifikasi: "Material Magnet, Diameter 1 cm, 99 Atoms & 136 Bonds" },
    { no: 48, kode: "BHP 38 01", nama: "Kawat Tembaga Email 1.00 mm (Enamel Wire Copper)", jumlahTotal: "2 bh", spesifikasi: "Merek Supreme, Thermal Class EIW-AI 200C, Size 1.00 mm, 10-12m/100g" },
    { no: 49, kode: "BHP 38 02", nama: "Kawat Tembaga Email 3.00 mm (Enamel Wire Copper)", jumlahTotal: "2 bh", spesifikasi: "Merek Supreme, Thermal Class EIW-AI 200C, Size 3.00 mm" },
    { no: 50, kode: "BHP 39 01", nama: "Lampu bohlam E10 mini 2,5V", jumlahTotal: "20 bh", spesifikasi: "Diameter 11 mm, Panjang 22,8 mm, Tegangan 2,5V, Arus 0,3A" },
    { no: 51, kode: "BHP 39 02", nama: "Bohlam Senter E10 Drat 6Volt", jumlahTotal: "20 bh", spesifikasi: "Diameter 11 mm, Panjang 22,8 mm, Tegangan 6V, Arus 0,5A" },
    { no: 52, kode: "BHP 40 01", nama: "Kawat Kasa", jumlahTotal: "4 bh", spesifikasi: "Kasa Asbes 16x16 cm, Stainless steel dengan asbes tengah" },
    { no: 53, kode: "BHP 40 02", nama: "Kaki Tiga", jumlahTotal: "4 bh", spesifikasi: "Bahan Besi, Diameter 11 cm, Tinggi ±16 cm" },
    { no: 54, kode: "BHP 40 03", nama: "Penjepit Tabung Reaksi", jumlahTotal: "6 bh", spesifikasi: "Panjang total 195 mm, Bahan kayu dengan kawat pegas baja" },
    { no: 55, kode: "BHP 41", nama: "Sarung Tangan", jumlahTotal: "4 pasang", spesifikasi: "-" },
    { no: 56, kode: "BHP 42 01", nama: "Solar Panel 70 x 70 mm", jumlahTotal: "12 bh", spesifikasi: "Ukuran 70 x 70 mm" },
    { no: 57, kode: "BHP 42 02", nama: "Solar Panel 110 x 69 mm", jumlahTotal: "10 bh", spesifikasi: "Ukuran 110 x 69 mm" },
    { no: 58, kode: "BHP 43", nama: "Speaker magnet", jumlahTotal: "5 bh", spesifikasi: "Diameter 57 mm, 8 ohm, 0,5 Watt" },
    { no: 59, kode: "BHP 44", nama: "Aplas roll", jumlahTotal: "2 bh", spesifikasi: "-" },
    { no: 60, kode: "BHP 45", nama: "Trafo 2 Ampere CT 18 Volt", jumlahTotal: "6 bh", spesifikasi: "Panjang kren 6 cm, Lebar kren 2,5 cm, Tinggi kren 5 cm" },
    { no: 61, kode: "BHP 46", nama: "Lampu Halogen", jumlahTotal: "3 bh", spesifikasi: "Tegangan 24 V, Daya 250 W" }
];

const dataAwal = {
    inventaris: inventarisPDF,
    bhp: inventarisBHPExcel,
    akunTamu: [],
    peminjaman: [],
    pengembalian: [],
    notifikasi: [],
    pemeliharaan: [
        {
            id: 101,
            waktu: "10/03/2026, 10:00:00",
            kodeAlat: "FPT-001-01",
            namaAlat: "Teleskop Starsense Explorer LT 80AZ",
            temuan: "Ada kerangka yang patah pada bagian dudukan",
            tindakan: "Pendataan kerusakan & isolasi unit",
            petugas: "admin2153@unsil.ac.id",
            hasil: "Rusak Berat (tidak bisa dipakai dan harus diperbaiki)"
        }
    ],
    audit: [
        { waktu: "23/11/2026, 12:35:00", peran: "admin2153@unsil.ac.id (Kepala Lab)", aksi: "Inisialisasi Sistem", detail: "Memuat 68 jenis alat (Total 221 unit) & 61 item Bahan Habis Pakai (BHP)." }
    ]
};

let db = JSON.parse(localStorage.getItem("simLabFisika_v5")) || dataAwal;
if (!db.bhp) db.bhp = inventarisBHPExcel;
if (!db.akunTamu) db.akunTamu = [];
if (!db.notifikasi) db.notifikasi = [];

let sesiAktif = JSON.parse(sessionStorage.getItem("sesiLabFisika")) || null;
let indexBarisUploadFoto = null;
let idVerifikasiAktif = null;
let html5QrScanner = null;

function simpanDB() {
    localStorage.setItem("simLabFisika_v5", JSON.stringify(db));
}

function getTimestamp() {
    return new Date().toLocaleString("id-ID");
}

// ================= MODE LOGIN INTERNAL & EKSTERNAL (TAMU) =================
function pilihModeAuth(mode) {
    document.getElementById("btnModeInternal").classList.toggle("active", mode === "internal");
    document.getElementById("btnModeEksternal").classList.toggle("active", mode === "eksternal");
    document.getElementById("formLoginInternal").style.display = (mode === "internal") ? "block" : "none";
    document.getElementById("panelEksternal").style.display = (mode === "eksternal") ? "block" : "none";
}

function pilihSubTamu(sub) {
    document.getElementById("btnSubLoginTamu").classList.toggle("active", sub === "login");
    document.getElementById("btnSubDaftarTamu").classList.toggle("active", sub === "daftar");
    document.getElementById("formLoginTamu").style.display = (sub === "login") ? "block" : "none";
    document.getElementById("formDaftarTamu").style.display = (sub === "daftar") ? "block" : "none";
}

function prosesLoginInternal(e) {
    e.preventDefault();
    const rawUser = document.getElementById("loginUsername").value.trim().toLowerCase();
    const pass = document.getElementById("loginPassword").value.trim();
    const errorEl = document.getElementById("loginErrorInternal");

    let userValid = null;

    if (rawUser === "admin2153@unsil.ac.id" && pass === "Labfisek2153") {
        userValid = { email: "admin2153@unsil.ac.id", nama: "Kepala Lab / Laboran", role: "laboran", roleLabel: "Kepala Lab / Laboran", idNum: "" };
    } else if (rawUser === "guru2153@unsil.ac.id" && pass === "Labfisek2153") {
        userValid = { email: "guru2153@unsil.ac.id", nama: "Guru Praktikum", role: "guru", roleLabel: "Guru", idNum: "" };
    } else if (rawUser === "dosen2153@unsil.ac.id" && pass === "Labfisek2153") {
        userValid = { email: "dosen2153@unsil.ac.id", nama: "Dosen Pengampu", role: "dosen", roleLabel: "Dosen", idNum: "" };
    } else {
        const polaSiswa = /^(\d+)@student\.unsil\.ac\.id$/;
        const cocokEmail = rawUser.match(polaSiswa);

        if (cocokEmail && pass === cocokEmail[1]) {
            userValid = { email: rawUser, nama: `Mahasiswa ${cocokEmail[1]}`, role: "siswa", roleLabel: `Mahasiswa/Siswa (${cocokEmail[1]})`, idNum: cocokEmail[1] };
        } else if (/^\d+$/.test(rawUser) && pass === rawUser) {
            userValid = { email: `${rawUser}@student.unsil.ac.id`, nama: `Mahasiswa ${rawUser}`, role: "siswa", roleLabel: `Mahasiswa/Siswa (${rawUser})`, idNum: rawUser };
        }
    }

    if (userValid) {
        errorEl.innerText = "";
        sesiAktif = userValid;
        sessionStorage.setItem("sesiLabFisika", JSON.stringify(sesiAktif));
        catatAudit("Login Internal", `Berhasil masuk sebagai ${userValid.roleLabel}.`);
        tampilkanHalamanUtama();
    } else {
        errorEl.innerText = "Username/NPM atau Password Internal tidak valid!";
    }
}

function prosesDaftarTamu(e) {
    e.preventDefault();
    const nama = document.getElementById("tamuDaftarNama").value.trim();
    const email = document.getElementById("tamuDaftarEmail").value.trim().toLowerCase();
    const password = document.getElementById("tamuDaftarPassword").value.trim();
    const msgEl = document.getElementById("daftarMsgTamu");

    const sudahAda = db.akunTamu.some(acc => acc.email === email);
    if (sudahAda) {
        msgEl.style.color = "#dc2626";
        msgEl.innerText = "Email sudah terdaftar! Silakan langsung masuk melalui tab Masuk Tamu.";
        return;
    }

    db.akunTamu.push({ nama, email, password, waktuDaftar: getTimestamp() });
    simpanDB();

    msgEl.style.color = "#166534";
    msgEl.innerText = "Pendaftaran berhasil! Silakan masuk menggunakan email dan password Anda.";
    e.target.reset();
    setTimeout(() => {
        pilihSubTamu("login");
        document.getElementById("tamuLoginEmail").value = email;
        msgEl.innerText = "";
    }, 1200);
}

function prosesLoginTamu(e) {
    e.preventDefault();
    const email = document.getElementById("tamuLoginEmail").value.trim().toLowerCase();
    const password = document.getElementById("tamuLoginPassword").value.trim();
    const errorEl = document.getElementById("loginErrorTamu");

    const akun = db.akunTamu.find(acc => acc.email === email && acc.password === password);
    if (!akun) {
        errorEl.innerText = "Email atau password tamu salah, atau akun belum didaftarkan.";
        return;
    }

    errorEl.innerText = "";
    sesiAktif = {
        email: akun.email,
        nama: akun.nama,
        role: "tamu",
        roleLabel: `Eksternal / Tamu (${akun.nama})`,
        idNum: ""
    };
    sessionStorage.setItem("sesiLabFisika", JSON.stringify(sesiAktif));
    catatAudit("Login Eksternal (Tamu)", `Tamu ${akun.nama} (${akun.email}) masuk ke sistem.`);
    tampilkanHalamanUtama();
}

function prosesLogout() {
    hentikanScanKamera();
    if (sesiAktif) {
        catatAudit("Logout Sistem", `Keluar dari sesi (${sesiAktif.email}).`);
    }
    sesiAktif = null;
    sessionStorage.removeItem("sesiLabFisika");
    document.getElementById("formLoginInternal").reset();
    document.getElementById("notifDropdown").style.display = "none";
    document.getElementById("appPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

function tampilkanHalamanUtama() {
    if (!sesiAktif) return;
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appPage").style.display = "block";
    document.getElementById("displayUserEmail").innerText = sesiAktif.email;
    document.getElementById("displayUserRole").innerText = sesiAktif.roleLabel;
    terapkanHakAkses(sesiAktif.role);
    renderSemua();
}

function terapkanHakAkses(peran) {
    const isLaboran = (peran === "laboran");
    document.querySelectorAll(".laboran-only").forEach(el => {
        el.style.display = isLaboran ? "" : "none";
    });
    document.querySelectorAll(".non-laboran-only").forEach(el => {
        el.style.display = !isLaboran ? "" : "none";
    });

    // Pastikan jika tab aktif sebelumnya adalah Pemeliharaan lalu berganti akun non-laboran, kembali ke tab 1
    if (!isLaboran && document.getElementById("tab-pemeliharaan").classList.contains("active")) {
        const firstTabBtn = document.querySelector(".tabs .tab-btn");
        bukaTab("inventaris", firstTabBtn);
    }
}

// ================= NOTIFIKASI LONCENG (PENGGUNA SELAIN LABORAN) =================
function togglePanelNotifikasi() {
    const dd = document.getElementById("notifDropdown");
    dd.style.display = (dd.style.display === "none") ? "block" : "none";
}

function tandaiSemuaDibaca() {
    if (!sesiAktif) return;
    db.notifikasi.forEach(n => {
        if (n.targetEmail === sesiAktif.email) n.dibaca = true;
    });
    simpanDB();
    renderNotifikasi();
}

function renderNotifikasi() {
    if (!sesiAktif || sesiAktif.role === "laboran") return;
    const notifUser = db.notifikasi.filter(n => n.targetEmail === sesiAktif.email);
    const belumDibaca = notifUser.filter(n => !n.dibaca).length;

    const badge = document.getElementById("notifBadge");
    if (belumDibaca > 0) {
        badge.style.display = "flex";
        badge.innerText = belumDibaca;
    } else {
        badge.style.display = "none";
    }

    const listEl = document.getElementById("notifList");
    if (notifUser.length === 0) {
        listEl.innerHTML = `<div class="notif-item" style="color:#94a3b8; text-align:center;">Belum ada pemberitahuan dari Kepala Lab/Laboran.</div>`;
    } else {
        listEl.innerHTML = notifUser.map(n => `
            <div class="notif-item ${n.dibaca ? '' : 'unread'}">
                <div><strong>${n.judul}</strong></div>
                <div>${n.pesan}</div>
                <small>${n.waktu}</small>
            </div>
        `).join("");
    }
}

// ================= PANEL LAYANAN PEMINJAMAN & PENGEMBALIAN =================
function bukaPanelLayanan(jenis) {
    const formPinjam = document.getElementById("formPermohonanPinjam");
    const formKembali = document.getElementById("formPengembalianBarang");

    if (jenis === "pinjam") {
        formKembali.style.display = "none";
        formPinjam.style.display = "block";
        if (sesiAktif) {
            if (sesiAktif.idNum) document.getElementById("reqIdNomor").value = sesiAktif.idNum;
            if (sesiAktif.role === "tamu") document.getElementById("reqNama").value = sesiAktif.nama;
        }
    } else if (jenis === "kembali") {
        hentikanScanKamera();
        formPinjam.style.display = "none";
        formKembali.style.display = "block";
        if (sesiAktif) {
            if (sesiAktif.idNum) document.getElementById("retIdNomor").value = sesiAktif.idNum;
            if (sesiAktif.role === "tamu") document.getElementById("retNama").value = sesiAktif.nama;
        }
        const wadah = document.getElementById("wadahAlatKembali");
        if (wadah.children.length === 0) {
            tambahBarisAlatKembali();
        }
    }
}

function tutupSemuaPanelLayanan() {
    hentikanScanKamera();
    document.getElementById("formPermohonanPinjam").style.display = "none";
    document.getElementById("formPengembalianBarang").style.display = "none";
}

function tambahBarisAlatKembali() {
    const wadah = document.getElementById("wadahAlatKembali");
    const nomorKe = wadah.children.length + 1;

    let opsiAlat = `<option value="">-- Pilih Kode & Nama Alat --</option>`;
    db.inventaris.forEach(item => {
        opsiAlat += `<option value="${item.kode} - ${item.nama}">${item.kode} - ${item.nama}</option>`;
    });

    const divRow = document.createElement("div");
    divRow.className = "return-item-row";
    divRow.innerHTML = `
        <select class="ret-kode-alat" required>${opsiAlat}</select>
        <input type="number" class="ret-jumlah-alat" min="1" value="1" placeholder="Jml" title="Jumlah Unit" required>
        <input type="text" class="ret-keadaan-alat" placeholder="Keadaan Alat ${nomorKe} (mis: Baik / Lengkap)" required>
        <button type="button" class="btn-sm btn-danger" onclick="hapusBarisAlatKembali(this)" title="Hapus baris">✕</button>
    `;
    wadah.appendChild(divRow);
    perbaruiLabelKeadaanAlat();
}

function hapusBarisAlatKembali(btn) {
    const wadah = document.getElementById("wadahAlatKembali");
    if (wadah.children.length > 1) {
        btn.parentElement.remove();
        perbaruiLabelKeadaanAlat();
    } else {
        alert("Minimal harus terdapat 1 alat yang dikembalikan.");
    }
}

function perbaruiLabelKeadaanAlat() {
    const inputs = document.querySelectorAll(".ret-keadaan-alat");
    inputs.forEach((inp, idx) => {
        inp.placeholder = `Keadaan Alat ${idx + 1} (mis: Baik / Berfungsi Normal)`;
    });
}

// ================= QR CODE SCANNER & UPLOAD =================
function pilihOtomatisKodeAlat(teksHasilQR) {
    const kodeBersih = teksHasilQR.trim().toUpperCase();
    const select = document.getElementById("reqKodeAlat");
    let ditemukan = false;

    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value.toUpperCase() === kodeBersih || select.options[i].text.toUpperCase().includes(kodeBersih)) {
            select.selectedIndex = i;
            ditemukan = true;
            break;
        }
    }

    if (ditemukan) {
        alert(`QR Code berhasil dibaca! Alat terpilih: ${select.options[select.selectedIndex].text}`);
    } else {
        alert(`Kode "${teksHasilQR}" terbaca dari QR, tetapi tidak ditemukan pada daftar stok tersedia.`);
    }
}

function mulaiScanKamera() {
    const wrapper = document.getElementById("qrReaderWrapper");
    wrapper.style.display = "block";
    if (!html5QrScanner) {
        html5QrScanner = new Html5Qrcode("qrReader");
    }
    html5QrScanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
            hentikanScanKamera();
            pilihOtomatisKodeAlat(decodedText);
        },
        () => {}
    ).catch(() => {
        alert("Kamera tidak dapat diakses. Silakan gunakan tombol Upload Foto QR Code.");
        wrapper.style.display = "none";
    });
}

function hentikanScanKamera() {
    const wrapper = document.getElementById("qrReaderWrapper");
    if (html5QrScanner && html5QrScanner.isScanning) {
        html5QrScanner.stop().then(() => wrapper.style.display = "none").catch(() => wrapper.style.display = "none");
    } else if (wrapper) {
        wrapper.style.display = "none";
    }
}

function scanDariFileQR(event) {
    const file = event.target.files[0];
    if (!file) return;
    const fileScanner = new Html5Qrcode("qrFileHidden");
    fileScanner.scanFile(file, true)
        .then(decodedText => {
            pilihOtomatisKodeAlat(decodedText);
            event.target.value = "";
        })
        .catch(() => {
            alert("QR Code tidak terbaca pada gambar tersebut.");
            event.target.value = "";
        });
}

// ================= TRANSAKSI PEMINJAMAN & VERIFIKASI =================
function kirimPermohonanPinjam(e) {
    e.preventDefault();
    const namaPeminjam = document.getElementById("reqNama").value.trim();
    const idNomor = document.getElementById("reqIdNomor").value.trim();
    const telepon = document.getElementById("reqTelepon").value.trim();
    const kodeAlat = document.getElementById("reqKodeAlat").value;
    const jumlahUnit = parseInt(document.getElementById("reqJumlahUnit").value) || 1;
    const tglPinjam = document.getElementById("reqTglPinjam").value;
    const tglKembali = document.getElementById("reqTglKembali").value;
    const keperluan = document.getElementById("reqKeperluan").value.trim();

    const alat = db.inventaris.find(item => item.kode === kodeAlat);
    if (!alat) return;

    const sisa = (alat.baik + (alat.rusak || 0)) - (alat.dipinjam || 0);
    if (jumlahUnit > sisa) {
        alert(`Jumlah melebihi stok tersedia (${sisa} unit).`);
        return;
    }

    db.peminjaman.unshift({
        id: Date.now(),
        waktuPengajuan: getTimestamp(),
        pemohonEmail: sesiAktif ? sesiAktif.email : "",
        namaPeminjam,
        idNomor,
        telepon,
        kodeAlat: alat.kode,
        namaAlat: alat.nama,
        jumlahUnit,
        tglPinjam,
        tglKembali,
        keperluan,
        status: "Menunggu Verifikasi",
        catatanVerifikasi: ""
    });

    catatAudit("Permohonan Peminjaman", `${namaPeminjam} (${idNomor}) mengajukan peminjaman ${jumlahUnit} unit ${alat.kode} (${alat.nama}).`);
    e.target.reset();
    tutupSemuaPanelLayanan();
    alert("Formulir peminjaman berhasil dikirim! Pantau ikon lonceng notifikasi untuk status ACC dari Kepala Lab/Laboran.");
    renderSemua();
}

function bukaModalVerifikasi(idTransaksi) {
    const trx = db.peminjaman.find(item => item.id === idTransaksi);
    if (!trx) return;
    idVerifikasiAktif = idTransaksi;
    document.getElementById("catatanVerifikasiInput").value = "";

    document.getElementById("detailVerifikasiPinjam").innerHTML = `
        <p><strong>Nama Peminjam:</strong> ${trx.namaPeminjam}</p>
        <p><strong>NIP / NPM / ID:</strong> ${trx.idNomor}</p>
        <p><strong>No. Telepon / WA:</strong> ${trx.telepon}</p>
        <p><strong>Alat Diminta:</strong> ${trx.kodeAlat} - ${trx.namaAlat} (<b>${trx.jumlahUnit || 1} unit</b>)</p>
        <p><strong>Rencana Pinjam:</strong> ${trx.tglPinjam} s.d. ${trx.tglKembali}</p>
        <p><strong>Keperluan:</strong> ${trx.keperluan}</p>
    `;
    document.getElementById("modalVerifikasiPinjam").style.display = "flex";
}

function tutupModalVerifikasi() {
    document.getElementById("modalVerifikasiPinjam").style.display = "none";
    idVerifikasiAktif = null;
}

function prosesKeputusanPinjam(keputusan) {
    if (!idVerifikasiAktif) return;
    const trx = db.peminjaman.find(item => item.id === idVerifikasiAktif);
    if (!trx) return;

    const catatan = document.getElementById("catatanVerifikasiInput").value.trim();

    if (keputusan === "Diizinkan") {
        const alat = db.inventaris.find(item => item.kode === trx.kodeAlat);
        const jml = trx.jumlahUnit || 1;
        if (alat) {
            const sisa = (alat.baik + (alat.rusak || 0)) - (alat.dipinjam || 0);
            if (sisa < jml) {
                alert("Gagal mengizinkan: Stok unit alat sudah tidak mencukupi.");
                return;
            }
            alat.dipinjam = (alat.dipinjam || 0) + jml;
        }
        trx.status = "Diizinkan";
        trx.catatanVerifikasi = catatan || "Diizinkan untuk diambil di laboratorium.";

        if (trx.pemohonEmail) {
            db.notifikasi.unshift({
                id: Date.now(),
                targetEmail: trx.pemohonEmail,
                judul: "✅ Peminjaman Diizinkan (ACC)",
                pesan: `Permohonan ${trx.kodeAlat} - ${trx.namaAlat} (${jml} unit) telah DIIZINKAN. Catatan: ${trx.catatanVerifikasi}`,
                waktu: getTimestamp(),
                dibaca: false
            });
        }
        catatAudit("Verifikasi Peminjaman", `Mengizinkan peminjaman ${trx.namaPeminjam} untuk ${jml} unit ${trx.kodeAlat}.`);
    } else {
        if (!catatan) {
            alert("Harap tuliskan alasan/catatan penolakan agar peminjam mengetahuinya melalui notifikasi.");
            return;
        }
        trx.status = "Ditolak";
        trx.catatanVerifikasi = catatan;

        if (trx.pemohonEmail) {
            db.notifikasi.unshift({
                id: Date.now(),
                targetEmail: trx.pemohonEmail,
                judul: "❌ Peminjaman Tidak Diizinkan",
                pesan: `Permohonan ${trx.kodeAlat} - ${trx.namaAlat} DITOLAK. Catatan Laboran: ${catatan}`,
                waktu: getTimestamp(),
                dibaca: false
            });
        }
        catatAudit("Verifikasi Peminjaman", `Menolak permohonan ${trx.namaPeminjam} (${trx.kodeAlat}). Catatan: ${catatan}`);
    }

    tutupModalVerifikasi();
    renderSemua();
}

// ================= FORMULIR PENGEMBALIAN BARANG =================
function kirimPengembalianBarang(e) {
    e.preventDefault();
    const nama = document.getElementById("retNama").value.trim();
    const idNomor = document.getElementById("retIdNomor").value.trim();
    const telepon = document.getElementById("retTelepon").value.trim();
    const statusSewa = document.getElementById("retStatusSewa").value;
    const jumlahBayarTeks = document.getElementById("retJumlahBayarTeks").value.trim();
    const keteranganBayar = document.getElementById("retKeteranganBayar").value.trim();
    const nominalBayar = document.getElementById("retNominalBayar").value.trim();
    const catatanKhusus = document.getElementById("retCatatanKhusus").value.trim();

    const rows = document.querySelectorAll(".return-item-row");
    const daftarAlatKembali = [];
    rows.forEach((row, idx) => {
        const alatVal = row.querySelector(".ret-kode-alat").value;
        const jmlVal = parseInt(row.querySelector(".ret-jumlah-alat").value) || 1;
        const keadaanVal = row.querySelector(".ret-keadaan-alat").value.trim();
        if (alatVal) {
            daftarAlatKembali.push({
                urutan: idx + 1,
                alat: alatVal,
                kode: alatVal.split(" - ")[0].trim(),
                jumlah: jmlVal,
                keadaan: keadaanVal
            });
        }
    });

    const fileFotoAlat = document.getElementById("retFotoAlat").files[0];
    const fileBuktiBayar = document.getElementById("retBuktiBayar").files[0];

    kompresGambar(fileFotoAlat, function(base64FotoAlat) {
        kompresGambar(fileBuktiBayar, function(base64BuktiBayar) {
            db.pengembalian.unshift({
                id: Date.now(),
                waktuKembali: getTimestamp(),
                nama,
                idNomor,
                telepon,
                daftarAlat: daftarAlatKembali,
                fotoAlat: base64FotoAlat,
                statusSewa,
                buktiBayar: base64BuktiBayar,
                jumlahBayarTeks,
                keteranganBayar,
                nominalBayar,
                catatanKhusus,
                statusValidasi: "Menunggu Konfirmasi Laboran"
            });

            catatAudit("Pengajuan Pengembalian", `${nama} (${idNomor}) mengirim formulir pengembalian barang (${daftarAlatKembali.length} item) - Status Sewa: ${statusSewa}.`);
            e.target.reset();
            document.getElementById("wadahAlatKembali").innerHTML = "";
            tutupSemuaPanelLayanan();
            alert("Formulir pengembalian barang berhasil dikirim! Menunggu konfirmasi Kepala Lab / Laboran.");
            renderSemua();
        });
    });
}

function konfirmasiValidasiKembali(idKembali) {
    const itemKembali = db.pengembalian.find(k => k.id === idKembali);
    if (!itemKembali || itemKembali.statusValidasi === "Terkonfirmasi") return;

    itemKembali.daftarAlat.forEach(d => {
        const alatInv = db.inventaris.find(a => a.kode === d.kode);
        if (alatInv && alatInv.dipinjam > 0) {
            alatInv.dipinjam = Math.max(0, alatInv.dipinjam - d.jumlah);
        }
    });

    itemKembali.statusValidasi = "Terkonfirmasi";
    catatAudit("Konfirmasi Pengembalian", `Mengonfirmasi pengembalian barang atas nama ${itemKembali.nama} (${itemKembali.idNomor}).`);
    renderSemua();
}

// ================= BAHAN HABIS PAKAI (BHP) =================
function tambahBHP(e) {
    e.preventDefault();
    const kode = document.getElementById("kodeBHP").value.trim().toUpperCase();
    const nama = document.getElementById("namaBHP").value.trim();
    const jumlahTotal = document.getElementById("jumlahBHP").value.trim();
    const spesifikasi = document.getElementById("spesifikasiBHP").value.trim();

    db.bhp.push({
        no: db.bhp.length + 1,
        kode,
        nama,
        jumlahTotal,
        spesifikasi
    });

    catatAudit("Tambah Data BHP", `Menambahkan BHP baru: ${kode} - ${nama} (${jumlahTotal})`);
    e.target.reset();
    renderSemua();
}

function editStokBHP(index) {
    const item = db.bhp[index];
    if (!item) return;
    const jumlahBaru = prompt(`Ubah Jumlah Total stok untuk ${item.kode} - ${item.nama}:`, item.jumlahTotal);
    if (jumlahBaru !== null && jumlahBaru.trim() !== "") {
        item.jumlahTotal = jumlahBaru.trim();
        catatAudit("Update Stok BHP", `Memperbarui stok ${item.kode} (${item.nama}) menjadi ${item.jumlahTotal}`);
        renderSemua();
    }
}

function renderBHP() {
    const keyword = (document.getElementById("cariBHP")?.value || "").toLowerCase();
    const peran = sesiAktif ? sesiAktif.role : "";
    const tbody = document.getElementById("tabelBHP");
    if (!tbody) return;

    tbody.innerHTML = "";
    db.bhp.forEach((item, index) => {
        if (
            item.kode.toLowerCase().includes(keyword) ||
            item.nama.toLowerCase().includes(keyword) ||
            item.spesifikasi.toLowerCase().includes(keyword)
        ) {
            const aksi = peran === "laboran"
                ? `<td><button class="btn-sm btn-edit" onclick="editStokBHP(${index})">Update Stok</button></td>`
                : "";
            tbody.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${item.kode}</strong></td>
                    <td><strong>${item.nama}</strong></td>
                    <td><span class="badge bg-blue">${item.jumlahTotal}</span></td>
                    <td class="spec-cell">${item.spesifikasi}</td>
                    ${aksi}
                </tr>
            `;
        }
    });
}

// ================= PEMELIHARAAN & EDIT KONDISI =================
function catatPemeliharaan(e) {
    e.preventDefault();
    const indexAlat = document.getElementById("pilihAlatRawat").value;
    const temuan = document.getElementById("temuanRawat").value.trim();
    const tindakan = document.getElementById("tindakanRawat").value.trim();
    const hasil = document.getElementById("hasilRawat").value;

    const alat = db.inventaris[indexAlat];
    if (!alat) return;

    sinkronkanStokPemeliharaan(alat, hasil);

    db.pemeliharaan.unshift({
        id: Date.now(),
        waktu: getTimestamp(),
        kodeAlat: alat.kode,
        namaAlat: alat.nama,
        temuan,
        tindakan,
        petugas: sesiAktif ? sesiAktif.email : "Laboran",
        hasil
    });

    catatAudit("Pemeliharaan Alat", `Mencatat pemeliharaan ${alat.kode} (${alat.nama}) dengan kondisi akhir: ${hasil}`);
    e.target.reset();
    renderSemua();
}

function ubahKondisiPemeliharaan(idRawat, kondisiBaru) {
    const logRawat = db.pemeliharaan.find(r => r.id === idRawat);
    if (!logRawat) return;

    logRawat.hasil = kondisiBaru;
    const alat = db.inventaris.find(a => a.kode === logRawat.kodeAlat);
    if (alat) {
        sinkronkanStokPemeliharaan(alat, kondisiBaru);
    }

    catatAudit("Update Kondisi Pemeliharaan", `Mengubah kondisi akhir ${logRawat.kodeAlat} menjadi: ${kondisiBaru}`);
    renderSemua();
}

function sinkronkanStokPemeliharaan(alat, statusKondisi) {
    if (statusKondisi.startsWith("Rusak")) {
        if (alat.baik > 0) {
            alat.baik -= 1;
            alat.rusak = (alat.rusak || 0) + 1;
        }
        alat.ket = statusKondisi;
    } else if (statusKondisi === "Sudah Diperbaiki") {
        if ((alat.rusak || 0) > 0) {
            alat.rusak -= 1;
            alat.baik += 1;
        }
        alat.ket = "Sudah diperbaiki";
    }
}

function bukaModalEditKondisi(index) {
    const alat = db.inventaris[index];
    document.getElementById("editIndexAlat").value = index;
    document.getElementById("editKondisiJudul").innerText = `${alat.kode} — ${alat.nama}`;
    document.getElementById("editJumlahBaik").value = alat.baik;
    document.getElementById("editJumlahRusak").value = alat.rusak || 0;
    document.getElementById("editJumlahDipinjam").value = alat.dipinjam || 0;
    document.getElementById("editKeteranganAlat").value = alat.ket || "";
    document.getElementById("modalEditKondisi").style.display = "flex";
}

function tutupModalKondisi() {
    document.getElementById("modalEditKondisi").style.display = "none";
}

function simpanEditKondisi(e) {
    e.preventDefault();
    const index = parseInt(document.getElementById("editIndexAlat").value);
    const alat = db.inventaris[index];
    if (!alat) return;

    alat.baik = parseInt(document.getElementById("editJumlahBaik").value);
    alat.rusak = parseInt(document.getElementById("editJumlahRusak").value);
    alat.dipinjam = parseInt(document.getElementById("editJumlahDipinjam").value);
    alat.ket = document.getElementById("editKeteranganAlat").value.trim();

    catatAudit("Edit Kondisi Alat", `Mengubah rincian ${alat.kode}: Baik=${alat.baik}, Rusak=${alat.rusak}, Dipinjam=${alat.dipinjam}`);
    tutupModalKondisi();
    renderSemua();
}

// ================= UTILITAS GAMBAR, INVENTARIS & RENDER =================
function kompresGambar(file, callback) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement("canvas");
            const maxWidth = 350;
            const scale = maxWidth / img.width;
            canvas.width = maxWidth;
            canvas.height = img.height * scale;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            callback(canvas.toDataURL("image/jpeg", 0.72));
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function picuUploadFotoBaris(index) {
    indexBarisUploadFoto = index;
    document.getElementById("updateFotoBaris").click();
}

function prosesUpdateFotoBaris(event) {
    const file = event.target.files[0];
    if (!file || indexBarisUploadFoto === null) return;
    kompresGambar(file, function(base64Foto) {
        const alat = db.inventaris[indexBarisUploadFoto];
        alat.foto = base64Foto;
        catatAudit("Upload Foto Alat", `Memperbarui foto dokumentasi untuk ${alat.kode} - ${alat.nama}`);
        renderSemua();
        event.target.value = "";
    });
}

function bukaModalFoto(src, caption) {
    document.getElementById("imgModalPreview").src = src;
    document.getElementById("captionModalPreview").innerText = caption;
    document.getElementById("modalFoto").style.display = "flex";
}

function tutupModalFoto() {
    document.getElementById("modalFoto").style.display = "none";
}

function catatAudit(aksi, detail) {
    const aktor = sesiAktif ? `${sesiAktif.email} (${sesiAktif.roleLabel})` : "Sistem";
    db.audit.unshift({ waktu: getTimestamp(), peran: aktor, aksi: aksi, detail: detail });
    simpanDB();
}

function bukaTab(namaTab, btnElement) {
    document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.getElementById("tab-" + namaTab).classList.add("active");
    if (btnElement) btnElement.classList.add("active");
}

function tambahAlat(e) {
    e.preventDefault();
    const kode = document.getElementById("kodeAlat").value.trim().toUpperCase();
    const nama = document.getElementById("namaAlat").value.trim();
    const kategori = document.getElementById("kategoriAlat").value;
    const spesifikasi = document.getElementById("spesifikasiAlat").value.trim();
    const baik = parseInt(document.getElementById("jumlahAlat").value);
    const ket = document.getElementById("keteranganAlat").value.trim();
    const fileFoto = document.getElementById("fotoAlatInput").files[0];

    const simpanDataBaru = (fotoBase64) => {
        db.inventaris.push({
            no: db.inventaris.length + 1,
            kode, nama, kategori, spesifikasi,
            baik, rusak: 0, satuan: "Buah",
            tglMasuk: "2026", ket, dipinjam: 0,
            foto: fotoBase64
        });
        catatAudit("Tambah Inventaris", `Menambahkan alat baru: ${kode} - ${nama} (${baik} unit)`);
        e.target.reset();
        renderSemua();
    };

    if (fileFoto) kompresGambar(fileFoto, simpanDataBaru);
    else simpanDataBaru("");
}

function hapusAlat(index) {
    const alat = db.inventaris[index];
    if (confirm(`Hapus ${alat.nama} (${alat.kode}) dari master data?`)) {
        db.inventaris.splice(index, 1);
        catatAudit("Hapus Inventaris", `Menghapus alat ${alat.kode} - ${alat.nama}`);
        renderSemua();
    }
}

function renderSemua() {
    if (!sesiAktif) return;
    const keyword = document.getElementById("cariAlat").value.toLowerCase();
    const peran = sesiAktif.role;

    let totalSeluruhUnit = 0;
    let totalDipinjam = 0;
    let totalPerawatan = 0;

    db.inventaris.forEach(a => {
        totalSeluruhUnit += (a.baik + (a.rusak || 0));
        totalDipinjam += (a.dipinjam || 0);
        if ((a.rusak || 0) > 0 || (a.ket && a.ket.trim() !== "")) totalPerawatan++;
    });

    const stokUnitTersedia = Math.max(0, totalSeluruhUnit - totalDipinjam);

    document.getElementById("statTotal").innerText = db.inventaris.length;
    document.getElementById("statTotalUnit").innerText = totalSeluruhUnit;
    document.getElementById("statDipinjam").innerText = totalDipinjam;
    document.getElementById("statStokUnit").innerText = stokUnitTersedia;
    document.getElementById("statPerawatan").innerText = totalPerawatan;

    // 1. Render Tabel Master Inventaris
    const tbodyInv = document.getElementById("tabelInventaris");
    const selectReqAlat = document.getElementById("reqKodeAlat");
    const selectRawat = document.getElementById("pilihAlatRawat");

    tbodyInv.innerHTML = "";
    selectReqAlat.innerHTML = `<option value="">-- Pilih Kode & Nama Alat yang Tersedia --</option>`;
    selectRawat.innerHTML = `<option value="">-- Pilih Alat untuk Dicatat --</option>`;

    db.inventaris.forEach((item, index) => {
        const totalStok = item.baik + (item.rusak || 0);
        const tersedia = totalStok - (item.dipinjam || 0);

        if (tersedia > 0) {
            selectReqAlat.innerHTML += `<option value="${item.kode}">${item.kode} - ${item.nama} (Stok: ${tersedia})</option>`;
        }
        selectRawat.innerHTML += `<option value="${index}">${item.kode} - ${item.nama}</option>`;

        if (
            item.kode.toLowerCase().includes(keyword) ||
            item.nama.toLowerCase().includes(keyword) ||
            item.kategori.toLowerCase().includes(keyword) ||
            item.spesifikasi.toLowerCase().includes(keyword)
        ) {
            let statusLabel = tersedia > 0 ? `Tersedia (${tersedia})` : "Dipinjam Semua";
            let badgeStatus = tersedia > 0 ? "bg-green" : "bg-orange";
            if (item.baik === 0 && item.rusak > 0) {
                statusLabel = "Rusak";
                badgeStatus = "bg-red";
            }

            let fotoHTML = item.foto
                ? `<img src="${item.foto}" class="thumb-alat" alt="${item.nama}" onclick="bukaModalFoto('${item.foto}', '${item.kode} - ${item.nama}')">`
                : `<div class="no-photo">Belum ada foto</div>`;

            let kolomAksi = peran === "laboran"
                ? `<td>
                    <button class="btn-sm btn-edit" onclick="bukaModalEditKondisi(${index})">Edit Kondisi</button>
                    <button class="btn-sm btn-photo" onclick="picuUploadFotoBaris(${index})">+ Foto</button>
                    <button class="btn-sm btn-danger" onclick="hapusAlat(${index})">Hapus</button>
                   </td>`
                : "";

            tbodyInv.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${fotoHTML}</td>
                    <td><strong>${item.kode}</strong></td>
                    <td><strong>${item.nama}</strong></td>
                    <td>${item.kategori}</td>
                    <td class="spec-cell">${item.spesifikasi}</td>
                    <td>
                        Baik: <b>${item.baik}</b> | Rusak: <b>${item.rusak || 0}</b><br>
                        <small style="color:#b45309;">Dipinjam: <b>${item.dipinjam || 0}</b> ${item.satuan}</small>
                    </td>
                    <td><small>Masuk: ${item.tglMasuk}<br>${item.ket ? `<span style="color:#b45309;">*${item.ket}</span>` : ""}</small></td>
                    <td><span class="badge ${badgeStatus}">${statusLabel}</span></td>
                    ${kolomAksi}
                </tr>
            `;
        }
    });

    // 2A. Render Tabel Permohonan Peminjaman
    const tbodyPinjam = document.getElementById("tabelPeminjaman");
    tbodyPinjam.innerHTML = "";
    if (db.peminjaman.length === 0) {
        tbodyPinjam.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#94a3b8;">Belum ada permohonan peminjaman alat.</td></tr>`;
    } else {
        db.peminjaman.forEach(trx => {
            let badge = "bg-blue";
            let catatanAmbil = "<br><small style='color:#1e40af;'>Belum boleh diambil (menunggu verifikasi)</small>";

            if (trx.status === "Diizinkan") {
                badge = "bg-green";
                catatanAmbil = `<br><small style='color:#166534;'>✓ Diizinkan: ${trx.catatanVerifikasi || "Silakan diambil"}</small>`;
            } else if (trx.status === "Ditolak") {
                badge = "bg-red";
                catatanAmbil = `<br><small style='color:#991b1b;'>Catatan: ${trx.catatanVerifikasi || "-"}</small>`;
            }

            let aksiLaboran = "";
            if (peran === "laboran") {
                if (trx.status === "Menunggu Verifikasi") {
                    aksiLaboran = `<td><button class="btn-sm btn-primary" onclick="bukaModalVerifikasi(${trx.id})">Verifikasi Formulir Peminjaman</button></td>`;
                } else {
                    aksiLaboran = `<td><small>Sudah Diverifikasi (${trx.status})</small></td>`;
                }
            }

            tbodyPinjam.innerHTML += `
                <tr>
                    <td><small>${trx.waktuPengajuan}</small></td>
                    <td>
                        <strong>${trx.namaPeminjam}</strong><br>
                        <small>NIP/NPM/ID: ${trx.idNomor} | WA: ${trx.telepon}</small>
                    </td>
                    <td>
                        <strong>${trx.kodeAlat}</strong> - ${trx.namaAlat} (<b>${trx.jumlahUnit || 1} unit</b>)<br>
                        <small style="color:#475569;">Keperluan: ${trx.keperluan}</small>
                    </td>
                    <td><small>Pinjam: <b>${trx.tglPinjam}</b><br>Kembali: <b>${trx.tglKembali}</b></small></td>
                    <td><span class="badge ${badge}">${trx.status}</span>${catatanAmbil}</td>
                    ${aksiLaboran}
                </tr>
            `;
        });
    }

    // 2B. Render Tabel Pengembalian Barang
    const tbodyKembali = document.getElementById("tabelPengembalian");
    tbodyKembali.innerHTML = "";
    if (!db.pengembalian || db.pengembalian.length === 0) {
        tbodyKembali.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#94a3b8;">Belum ada data pengajuan pengembalian barang.</td></tr>`;
    } else {
        db.pengembalian.forEach(ret => {
            let rincianAlatHTML = ret.daftarAlat.map(d =>
                `<div>• <b>${d.alat}</b> (${d.jumlah} unit)<br><small style="color:#0f766e;">Keadaan Alat ${d.urutan}: ${d.keadaan}</small></div>`
            ).join("");

            let badgeSewa = ret.statusSewa === "Lunas" ? "bg-green" : "bg-orange";
            let aksiValidasi = "";
            if (peran === "laboran") {
                aksiValidasi = ret.statusValidasi === "Menunggu Konfirmasi Laboran"
                    ? `<td><button class="btn-sm btn-return" onclick="konfirmasiValidasiKembali(${ret.id})">✓ Konfirmasi Kembali</button></td>`
                    : `<td><span class="badge bg-green">✓ Diterima Lab</span></td>`;
            }

            tbodyKembali.innerHTML += `
                <tr>
                    <td><small>${ret.waktuKembali}</small></td>
                    <td>
                        <strong>${ret.nama}</strong><br>
                        <small>NIP/NPM: ${ret.idNomor}<br>WA: ${ret.telepon}</small>
                    </td>
                    <td>${rincianAlatHTML}</td>
                    <td>
                        <div style="display:flex; gap:6px;">
                            <img src="${ret.fotoAlat}" class="thumb-alat" title="Klik perbesar Foto Alat" onclick="bukaModalFoto('${ret.fotoAlat}', 'Foto Alat Dikembalikan - ${ret.nama}')">
                            <img src="${ret.buktiBayar}" class="thumb-alat" title="Klik perbesar Bukti Bayar" onclick="bukaModalFoto('${ret.buktiBayar}', 'Bukti Pembayaran Sewa - ${ret.nama}')">
                        </div>
                    </td>
                    <td>
                        <span class="badge ${badgeSewa}">${ret.statusSewa}</span><br>
                        <small><b>${ret.jumlahBayarTeks}</b> (${ret.nominalBayar})<br>${ret.keteranganBayar}</small>
                    </td>
                    <td><small>${ret.catatanKhusus || "-"}</small></td>
                    ${aksiValidasi}
                </tr>
            `;
        });
    }

    // 3. Render Tabel Bahan Habis Pakai (BHP)
    renderBHP();

    // 4. Render Tabel Pemeliharaan & Kalibrasi
    const tbodyRawat = document.getElementById("tabelPemeliharaan");
    tbodyRawat.innerHTML = "";
    db.pemeliharaan.forEach(r => {
        let badge = r.hasil === "Sudah Diperbaiki" ? "bg-green" : (r.hasil.includes("Ringan") ? "bg-orange" : "bg-red");
        let kolomEditRawat = peran === "laboran"
            ? `<td>
                <select onchange="ubahKondisiPemeliharaan(${r.id}, this.value)" style="font-size:0.78rem; padding:0.35rem;">
                    <option value="Rusak Ringan (masih bisa dipakai)" ${r.hasil.includes("Ringan") ? "selected" : ""}>Rusak Ringan (masih bisa dipakai)</option>
                    <option value="Rusak Berat (tidak bisa dipakai dan harus diperbaiki)" ${r.hasil.includes("Berat") ? "selected" : ""}>Rusak Berat (tidak bisa dipakai dan harus diperbaiki)</option>
                    <option value="Sudah Diperbaiki" ${r.hasil === "Sudah Diperbaiki" ? "selected" : ""}>Sudah Diperbaiki</option>
                </select>
               </td>`
            : "";

        tbodyRawat.innerHTML += `
            <tr>
                <td>${r.waktu}</td>
                <td><strong>${r.kodeAlat}</strong> - ${r.namaAlat}</td>
                <td>${r.temuan}</td>
                <td>${r.tindakan}</td>
                <td>${r.petugas}</td>
                <td><span class="badge ${badge}">${r.hasil}</span></td>
                ${kolomEditRawat}
            </tr>
        `;
    });

    // 5. Render Tabel Audit Trail
    const tbodyAudit = document.getElementById("tabelAudit");
    tbodyAudit.innerHTML = "";
    db.audit.forEach(log => {
        tbodyAudit.innerHTML += `
            <tr>
                <td>${log.waktu}</td>
                <td><strong>${log.peran}</strong></td>
                <td>${log.aksi}</td>
                <td>${log.detail}</td>
            </tr>
        `;
    });

    // 6. Render Notifikasi Lonceng
    renderNotifikasi();
}

function resetDataDemo() {
    if (confirm("Kembalikan seluruh data ke isi awal?")) {
        localStorage.removeItem("simLabFisika_v5");
        location.reload();
    }
}

if (sesiAktif) {
    tampilkanHalamanUtama();
}