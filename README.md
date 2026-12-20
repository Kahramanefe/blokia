# 🧩 BLOKİA

React Native ve Expo ile geliştirilmiş, 9x9 tahta üzerinde oynanan sürükle-bırak mekanikli mobil blok bulmaca oyunu.

## ✨ Özellikler
- 9x9 Oyun Tahtası Kare ve dikdörtgen blokları sürükle-bırak ile yerleştirme
- Gölge Önizleme (Snap Preview) Sürükleme sırasında bloğun oturacağı hücreleri önizleme
- Satır & Sütun Temizleme Eş zamanlı satırsütun silme ve 2x taban puan bonusu
- Kombo Sistemi Ardışık hamlelerde artan puan çarpanı (`x1.0`, `x1.5`, `x2.0`...)
- Oyuncu Girişi & Yerel Liderlik Tablosu Web (`localStorage`) ve mobil (`AsyncStorage`) uyumlu En İyi 5 Oyuncu sıralaması
- 60 FPS Animasyon `useNativeDriver true` ile akıcı dokunma ve bırakma deneyimi
- Oyun Bitti Kontrolü Kalan blokların tahtaya sığmadığı anda otomatik bitiş ekranı

## 🛠️ Kullanılan Teknolojiler
- [React Native](httpsreactnative.dev)
- [Expo](httpsexpo.dev)
- `@react-native-async-storageasync-storage`
- EAS Build (Android APK üretimi)

## 📁 Proje Yapısı
```text
BlokOyunu
├── App.js
├── app.json
├── eas.json
├── assets
│   └── icon.png
└── src
    ├── constants
    │   └── shapes.js
    ├── utils
    │   ├── gameLogic.js
    │   └── storage.js
    ├── components
    │   ├── DraggableShape.js
    │   └── LeaderboardList.js
    └── screens
        ├── LoginScreen.js
        └── GameScreen.js
