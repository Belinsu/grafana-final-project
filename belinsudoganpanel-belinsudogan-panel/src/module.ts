import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
   
    .addTextInput({
      path: 'panelTitle',
      name: 'Panel Başlığı',
      defaultValue: 'Belinsu Final Projesi',
    })
    .addTextInput({
      path: 'badgeText',
      name: 'Etiket Yazısı',
      defaultValue: 'High Pass',
    })
    
    
    .addTextInput({
        path: 'clickUrl',
        name: 'Tıklama Linki (URL)',
        description: 'Örn: https://www.google.com',
        defaultValue: '',
    })

  
    .addRadio({
        path: 'fontFamily',
        name: 'Yazı Tipi',
        defaultValue: 'Inter',
        settings: {
            options: [
                { value: 'Inter', label: 'Modern' },
                { value: 'Courier New', label: 'Retro' },
                { value: 'Times New Roman', label: 'Klasik' },
                { value: 'Comic Sans MS', label: 'Eğlenceli' },
            ]
        }
    })
    .addRadio({
        path: 'textAlign',
        name: 'Hizalama',
        defaultValue: 'center',
        settings: {
            options: [
                { value: 'left', label: 'Sol' },
                { value: 'center', label: 'Orta' },
                { value: 'right', label: 'Sağ' },
            ]
        }
    })
    .addSliderInput({
      path: 'fontSize',
      name: 'Yazı Boyutu',
      defaultValue: 18,
      settings: { min: 10, max: 50 },
    })

   
    .addColorPicker({
      path: 'cardBackgroundColor',
      name: 'Ana Renk',
      defaultValue: '#1f1c2c',
    })
    .addBooleanSwitch({
        path: 'useGradient',
        name: 'Gradient (Geçişli Renk) Kullan',
        defaultValue: false,
    })
    .addColorPicker({
        path: 'secondaryColor',
        name: 'İkinci Renk (Gradient)',
        defaultValue: '#4caf50',
        showIf: (config) => config.useGradient, 
    })

 
    .addSliderInput({
        path: 'borderRadius',
        name: 'Kenar Yuvarlaklığı',
        defaultValue: 20,
        settings: { min: 0, max: 50 },
    })
    .addSliderInput({
        path: 'borderWidth',
        name: 'Çerçeve Kalınlığı',
        defaultValue: 0,
        settings: { min: 0, max: 10 },
    })
    .addColorPicker({
        path: 'borderColor',
        name: 'Çerçeve Rengi',
        defaultValue: '#ffffff',
    })
    .addSliderInput({
        path: 'opacity',
        name: 'Şeffaflık',
        defaultValue: 1,
        settings: { min: 0.1, max: 1, step: 0.1 },
    })
    .addBooleanSwitch({
      path: 'enableAnimation',
      name: 'Hover Animasyonunu Aç',
      defaultValue: true,
    })
    .addSliderInput({
        path: 'rotationAngle',
        name: 'Eğiklik (Döndürme)', 
        defaultValue: 0,
        settings: { min: -10, max: 10 },
    })
    .addBooleanSwitch({
      path: 'blinkBadge',
      name: 'Etiketi Yanıp Söndür',
      defaultValue: false,
    })
    .addBooleanSwitch({
        path: 'showShadow',
        name: 'Gölge Efekti',
        defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'showDate',
      name: 'Saati Göster',
      defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'clock12h',
      name: '12 Saat Modu (AM/PM)',
      defaultValue: false,
    })
    .addBooleanSwitch({
      path: 'showStatistics',
      name: 'İstatistikleri Göster',
      defaultValue: true,
    })
    .addNumberInput({
        path: 'thresholdValue',
        name: 'Kritik Eşik Değeri',
        defaultValue: 100,
    })
    .addColorPicker({
        path: 'alertColor',
        name: 'Tehlike Rengi',
        defaultValue: '#ff0000',
    })
    .addTextInput({
        path: 'footerText',
        name: 'Alt Bilgi (İmza)',
        defaultValue: 'Developed by Belinsu',
    });
});