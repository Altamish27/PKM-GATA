// Sample data based on new API format
export const sampleMenuRecommendation = {
  "status": "success",
  "data": {
    "breakfast": {
      "time": "07:00-08:00",
      "menu_name": "Bubur Ayam Wortel Minyak Kelapa",
      "ingredients": [
        "Beras giling mentah (AR001, 10g)",
        "Ayam, daging segar (FR005, 10g)",
        "Wortel segar (DR166, 10g)",
        "Minyak kelapa (KR011, 1ml)"
      ],
      "portion": "±60-80g (bubur kental)",
      "instructions": [
        "Cuci bersih beras, masak dengan air hingga menjadi bubur yang sangat lunak dan kental.",
        "Rebus daging ayam hingga matang, haluskan hingga menjadi puree yang sangat lembut.",
        "Kukus wortel hingga empuk, haluskan hingga menjadi puree.",
        "Campurkan bubur beras, puree ayam, dan puree wortel. Tambahkan minyak kelapa, aduk rata.",
        "Saring kembali jika perlu untuk memastikan tekstur benar-benar halus dan tanpa gumpalan."
      ],
      "nutrition": {
        "energy_kcal": 77.8,
        "protein_g": 2.8,
        "carbs_g": 8.5,
        "fat_g": 3.7
      }
    },
    "morning_snack": {
      "time": "10:00-11:00",
      "menu_name": "Puree Pisang Ambon ASI",
      "ingredients": [
        "Pisang ambon segar (ER074, 20g)",
        "Susu ibu - ASI (JR002, 30ml)"
      ],
      "portion": "±50ml",
      "instructions": [
        "Kupas pisang ambon, lumatkan hingga halus menggunakan garpu atau blender.",
        "Campurkan pisang yang sudah dihaluskan dengan ASI/formula hingga mencapai konsistensi puree yang lembut.",
        "Saring jika diperlukan untuk memastikan tidak ada serat kasar."
      ],
      "nutrition": {
        "energy_kcal": 40.2,
        "protein_g": 0.7,
        "carbs_g": 7.0,
        "fat_g": 1.1
      }
    },
    "lunch": {
      "time": "13:00-14:00",
      "menu_name": "Bubur Hati Ayam Labu Kuning Minyak Zaitun",
      "ingredients": [
        "Beras giling mentah (AR001, 10g)",
        "Ayam, hati segar (FR007, 10g)",
        "Labu kuning segar (DR122, 15g)",
        "Minyak zaitun (KR014, 1ml)"
      ],
      "portion": "±60-80g (bubur kental)",
      "instructions": [
        "Cuci bersih beras, masak dengan air hingga menjadi bubur yang sangat lunak dan kental.",
        "Rebus hati ayam hingga matang, haluskan hingga menjadi puree yang sangat lembut.",
        "Kukus labu kuning hingga empuk, haluskan hingga menjadi puree.",
        "Campurkan bubur beras, puree hati ayam, dan puree labu kuning. Tambahkan minyak zaitun, aduk rata.",
        "Saring kembali jika perlu untuk memastikan tekstur benar-benar halus dan tanpa gumpalan."
      ],
      "nutrition": {
        "energy_kcal": 78.3,
        "protein_g": 3.8,
        "carbs_g": 9.4,
        "fat_g": 2.9
      }
    },
    "afternoon_snack": {
      "time": "15:00-16:00",
      "menu_name": "Puree Alpukat",
      "ingredients": [
        "Alpukat segar (ER003, 25g)",
        "Susu ibu - ASI (JR002, 20ml)"
      ],
      "portion": "±45ml",
      "instructions": [
        "Ambil daging alpukat yang sudah matang, lumatkan hingga halus.",
        "Campurkan dengan ASI/formula hingga mencapai tekstur yang lembut.",
        "Sajikan segera untuk mempertahankan nutrisi."
      ],
      "nutrition": {
        "energy_kcal": 45.5,
        "protein_g": 0.5,
        "carbs_g": 2.3,
        "fat_g": 4.2
      }
    },
    "dinner": {
      "time": "18:00-19:00",
      "menu_name": "Bubur Ikan Salmon Brokoli",
      "ingredients": [
        "Beras giling mentah (AR001, 10g)",
        "Ikan salmon segar (FR025, 15g)",
        "Brokoli segar (DR020, 10g)",
        "Minyak kelapa (KR011, 1ml)"
      ],
      "portion": "±70-90g (bubur kental)",
      "instructions": [
        "Masak beras hingga menjadi bubur yang sangat lunak.",
        "Kukus ikan salmon hingga matang sempurna, buang duri, haluskan.",
        "Kukus brokoli hingga sangat empuk, haluskan hingga lembut.",
        "Campurkan semua bahan dengan bubur, tambahkan minyak kelapa.",
        "Pastikan tekstur sangat halus dan tidak ada serpihan tulang ikan."
      ],
      "nutrition": {
        "energy_kcal": 82.6,
        "protein_g": 4.2,
        "carbs_g": 8.8,
        "fat_g": 3.5
      }
    },
    "daily_summary": {
      "total_energy_kcal": 324.4,
      "total_protein_g": 12.0,
      "total_carbs_g": 36.0,
      "total_fat_g": 15.4,
      "akg_requirement": "AKG energi 6mo: 200 kcal (dari MPASI), Protein: 10-13g (total harian dari ASI/formula + MPASI)",
      "akg_compliance": "Menu ini memenuhi target energi MPASI harian (~324 kcal melebihi target 200 kcal, sesuaikan porsi). Keragaman makanan (MKM) terpenuhi dengan serealia, protein hewani (daging ayam, hati ayam, ikan salmon), sayuran (wortel, labu kuning, brokoli), buah (pisang, alpukat), dan lemak tambahan. Kebutuhan protein hewani (TID) terpenuhi. Tekstur bubur kental dan porsi awal yang sesuai untuk bayi 6 bulan. Tidak ada penambahan gula atau garam. Nilai nutrisi di atas adalah estimasi dan akan dihitung ulang secara manual oleh sistem."
    },
    "recommendation": "Pastikan bayi mendapatkan ASI/formula sesuai kebutuhan sebagai sumber nutrisi utama. Perhatikan respons bayi terhadap setiap makanan baru dan tingkatkan porsi secara bertahap. Variasikan jenis protein hewani dan sayuran di hari berikutnya untuk memastikan asupan mikronutrien yang lebih lengkap. Porsi dapat disesuaikan dengan kondisi bayi - mulai dengan 2-3 sendok makan dan tingkatkan sesuai kebutuhan."
  }
}

// Function to save sample data to localStorage for testing
export function loadSampleMenuData() {
  if (typeof window !== 'undefined') {
    localStorage.setItem('currentMenuPlan', JSON.stringify(sampleMenuRecommendation))
    localStorage.setItem('currentChildData', JSON.stringify({
      childName: "Si Kecil",
      childAge: "6",
      childWeight: "7.5",
      childHeight: "65",
      childGender: "laki-laki"
    }))
  }
}
