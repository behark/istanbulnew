export type MenuItem = {
  name: string;
  description: string;
  price: number;
  allergens?: string[];
};

export type MenuCategory = {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    id: "fruhstuck",
    name: "Frühstück",
    nameEn: "Breakfast",
    icon: "🍳",
    items: [
      {
        name: "Açık Büfe Kahvaltı",
        description: "Offenes Frühstücksbuffet.",
        price: 14.9,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Açık Büfe Kahvaltı 12 Yaş Altı",
        description: "Offenes Frühstücksbuffet für Kinder unter 12 Jahren.",
        price: 9.9,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Menemen",
        description: "Türkische Eierpfanne.",
        price: 7.5,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Kıymalı Börek",
        description: "Mit Hackfleisch.",
        price: 4.2,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Peynirli Börek",
        description: "Mit Schafskäse.",
        price: 4.2,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Ispanaklı Börek",
        description: "Mit Spinat.",
        price: 4.2,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Patatesli Börek",
        description: "Mit Kartoffel.",
        price: 3.8,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Simit",
        description: "Mit Sesam.",
        price: 1.7,
        allergens: ["A", "C", "G", "N"],
      },
      {
        name: "Karışık Tost",
        description: "",
        price: 4.5,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Açma",
        description: "",
        price: 1.8,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Sucuklu Yumurta",
        description: "",
        price: 6.9,
      },
    ],
  },
  {
    id: "suppen",
    name: "Suppen",
    nameEn: "Soups",
    icon: "🍲",
    items: [
      {
        name: 'Mercimek Çorbası / "Linsensuppe"',
        description: "",
        price: 6.0,
      },
      {
        name: 'Kelle Paça Çorbası / "Lammkopesuppe"',
        description: "",
        price: 6.5,
      },
      {
        name: 'İşkembe Çorbası / "Pansensuppe"',
        description: "",
        price: 7.0,
      },
    ],
  },
  {
    id: "kebab",
    name: "Kebab",
    nameEn: "Kebab",
    icon: "🥙",
    items: [
      {
        name: 'Döner "Rindfleisch"',
        description: "Mit Sauce und Salat.",
        price: 7.9,
        allergens: ["A", "C", "F", "G", "L", "M", "N"],
      },
      {
        name: 'Dürüm "Rindfleisch"',
        description: "Mit Sauce und Salat.",
        price: 8.5,
        allergens: ["A", "C", "F", "G", "L", "M", "N"],
      },
      {
        name: 'Dönerbox "groß"',
        description: "Rindfleisch mit Salat, Reis oder Pommes.",
        price: 9.2,
        allergens: ["A", "C", "F", "G", "L", "M", "N"],
      },
      {
        name: "Vegetarisches Sandwich",
        description: "Salat, Schafskäse und Sauce.",
        price: 5.5,
        allergens: ["A", "C", "G", "M", "N"],
      },
      {
        name: "Vegetarisches Dürüm",
        description: "Salat, Schafskäse und Sauce.",
        price: 6.5,
        allergens: ["A", "C", "G", "M", "N"],
      },
    ],
  },
  {
    id: "pizza",
    name: "Pizza & Pide",
    nameEn: "Pizza & Pide",
    icon: "🫓",
    items: [
      {
        name: "Margharita",
        description: "Tomatensauce, Mozzarella und frisches Basilikum.",
        price: 9.9,
        allergens: ["A", "G"],
      },
      {
        name: "Funghi",
        description: "Tomatensauce, Käse, Champignon, Oregano.",
        price: 11.9,
        allergens: ["A", "G"],
      },
      {
        name: "Cardinale",
        description: "Tomatensauce, Käse, Putenschinken, Champignon, Oregano.",
        price: 11.9,
        allergens: ["A", "G"],
      },
      {
        name: "Prosciutto",
        description: "Tomatensauce, Käse, Putenschinken, Oregano.",
        price: 12.0,
        allergens: ["A", "G"],
      },
      {
        name: "Salami",
        description: "Tomatensauce, Käse, Salami, Oregano.",
        price: 12.0,
        allergens: ["A", "G"],
      },
      {
        name: "Jasmin",
        description: "Tomatensauce, Käse, Salami, Mais, Oregano.",
        price: 12.0,
        allergens: ["A", "G"],
      },
      {
        name: "Mafiosi",
        description:
          "Tomatensauce, Käse, Putenschinken, Salami, Zwiebel, Oregano.",
        price: 12.0,
        allergens: ["A", "G"],
      },
      {
        name: "Quattro",
        description:
          "Tomatensauce, Käse, Putenschinken, Salami, Pfefferoni, Oregano.",
        price: 12.0,
        allergens: ["A", "G"],
      },
      {
        name: "Al Tonno",
        description: "Tomatensauce, Käse, Thunfisch, Zwiebel, Oregano.",
        price: 12.0,
        allergens: ["A", "D", "G"],
      },
      {
        name: "Toscana",
        description:
          "Tomatensauce, Spiegelei, Käse, Salami, Zwiebel, Mais, Oregano.",
        price: 12.0,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Gemüse Pizza",
        description:
          "Tomatensauce, Käse, Tomaten, Zwiebel, Paprika, Mais, Champignon, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Diavolo",
        description:
          "Tomatensauce, Käse, Putenschinken, scharfe Pfefferoni, Knoblauch, Champignon, Mais, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Istanbul Pizza",
        description:
          "Tomatensauce, Käse, Pfefferoni, Zwiebel, Champignon, Mais, Kebapfleisch, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Kebap Pizza",
        description: "Tomatensauce, Käse, Kebapfleisch, Mais, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Hauspizza",
        description:
          "Tomatensauce, Käse, Kebap, Sucuk, Oliven, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Peppone",
        description:
          "Tomatensauce, Käse, Putenschinken, Mais, Champignon.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Rustica",
        description:
          "Tomatensauce, Käse, Salami, Champignon, Zwiebel, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Sucuk Pizza",
        description:
          "Tomatensauce, Käse, Knoblauchwurst, Champignon, Mais, Oregano.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Wunschpizza",
        description: "Pizza nach Wunsch.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Camillo",
        description: "Tomatensauce, Käse + 3 Wunschzutaten.",
        price: 12.5,
        allergens: ["A", "G"],
      },
      {
        name: "Kuşbaşı Pide",
        description: "Lammfleisch, Salat, Tzaziki.",
        price: 11.9,
        allergens: ["A", "G", "O"],
      },
      {
        name: "Kıymalı Pide",
        description: "Faschiertes Fleisch, Salat, Tzaziki.",
        price: 9.2,
        allergens: ["A", "G", "O"],
      },
      {
        name: "Peynirli Pide",
        description: "Käse, Salat, Tzaziki, Butter.",
        price: 8.5,
        allergens: ["A", "G", "O"],
      },
      {
        name: "Sucuklu Pide",
        description: "Käse, Salat, Tzaziki, Knoblauchwurst.",
        price: 8.9,
        allergens: ["A", "C", "G", "O"],
      },
      {
        name: "Lahmacun Groß",
        description: "Großer Lahmacun.",
        price: 8.5,
        allergens: ["A", "G", "O"],
      },
      {
        name: "Karışık Pide",
        description:
          "Faschiertes Fleisch, Lammfleisch, Mozzarella, Spiegelei, Salat, Tzaziki.",
        price: 12.9,
        allergens: ["A", "F", "G", "L", "M", "O"],
      },
      {
        name: "Extra Eier",
        description: "Zusatzoption für Pide.",
        price: 1.0,
        allergens: ["C"],
      },
      {
        name: "Extra Zutaten",
        description: "Zusätzliche Zutat.",
        price: 0.8,
      },
    ],
  },
  {
    id: "salate",
    name: "Salate",
    nameEn: "Salads",
    icon: "🥗",
    items: [
      {
        name: "Çoban Salatası / Hirtensalat",
        description: "Klassischer türkischer Hirtensalat.",
        price: 6.5,
      },
      {
        name: 'Karışık Salata / "Gemischter Salat"',
        description: "Gemischter Salat.",
        price: 5.9,
      },
      {
        name: 'Ton Balıklı Salata / "Thunfischsalat"',
        description: "Salat mit Thunfisch.",
        price: 8.9,
        allergens: ["D"],
      },
      {
        name: "Bauernsalat",
        description: "Bauernsalat.",
        price: 6.5,
      },
      {
        name: "Kebap Salat",
        description: "Salat mit Kebap.",
        price: 7.9,
      },
      {
        name: 'Cacık / "Tzaziki"',
        description: "Joghurt-Dip mit Gurke und Knoblauch.",
        price: 4.5,
        allergens: ["G"],
      },
      {
        name: "Ezme",
        description: "Würzige türkische Paste.",
        price: 4.5,
      },
    ],
  },
  {
    id: "grill",
    name: "Grill",
    nameEn: "Grill",
    icon: "🍖",
    items: [
      {
        name: 'Pirzola / "Lammkotelett"',
        description: "Reis oder Pommes, Salat, Fladenbrot.",
        price: 20.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: "Kuzu Şiş Kebap",
        description: "Lammfleisch, Salat, Reis, Fladenbrot.",
        price: 18.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: "Tavuk Şiş",
        description: "Hühnerspieß, Reis oder Pommes, Fladenbrot.",
        price: 16.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: 'Adana Kebap "scharf"',
        description:
          "Faschiertes (Lamm, Rind, Kalb), Reis, Salat, Fladenbrot.",
        price: 17.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: "Gyros Teller",
        description:
          "Gegrilltes Hühnerfleisch, gefüllte Paprika, Zwiebel, Tomaten, Reis oder Pommes, Fladenbrot.",
        price: 18.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: "Beyti Kebap",
        description:
          "Faschiertes (Lamm, Rind, Kalb mit Knoblauch, Zwiebel, Petersillie), Reis, Salat, Fladenbrot.",
        price: 19.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: "Köfte Teller",
        description: "Faschiertes, Reis, Salat, Fladenbrot.",
        price: 16.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: "Kavurma",
        description:
          "Lammfleisch gebraten mit Tomaten, Zwiebel und Paprika, Reis, Salat, Fladenbrot.",
        price: 19.9,
        allergens: ["A", "G", "M", "O"],
      },
      {
        name: 'Kebap Teller "Rindfleisch"',
        description:
          "Rindfleisch, Reis oder Pommes, Tzatziki, Salat, Fladenbrot.",
        price: 16.9,
        allergens: ["A", "F", "G", "L", "M", "N", "O"],
      },
      {
        name: "İskender Kebap",
        description:
          "Rindfleisch, Joghurtsauce mit Knoblauch, Fladenbrot, Butter.",
        price: 19.9,
        allergens: ["A", "G", "L", "M", "N", "O"],
      },
      {
        name: "İstanbul Karışık Teller",
        description:
          "Lammkotelett, Hühnerspieß, Lammspieß, Köfte, Salat, Fladenbrot, Pommes oder Reis.",
        price: 22.9,
        allergens: ["A", "L", "M", "O"],
      },
      {
        name: "Chicken Nuggets",
        description: "6 Stück mit Pommes und Ketchup.",
        price: 7.9,
        allergens: ["A", "C", "G", "M", "O"],
      },
      {
        name: "Chicken Nuggets Box",
        description: "5 Stück mit Pommes und Reis.",
        price: 8.5,
        allergens: ["A", "C", "G", "M", "O"],
      },
      {
        name: "Hühnerschnitzel",
        description: "Mit Salat, Pommes oder Reis.",
        price: 12.9,
        allergens: ["A", "C", "G", "M", "O"],
      },
      {
        name: "Pommes",
        description: "Portion Pommes.",
        price: 5.0,
        allergens: ["O"],
      },
    ],
  },
  {
    id: "getraenke",
    name: "Getränke",
    nameEn: "Drinks",
    icon: "🍵",
    items: [
      {
        name: "Cola Dose",
        description: "330 ml.",
        price: 2.8,
      },
      {
        name: "Fanta Dose",
        description: "",
        price: 2.8,
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    nameEn: "Desserts",
    icon: "🍯",
    items: [
      {
        name: 'Sütlaç / "Milchreis"',
        description: "",
        price: 3.5,
        allergens: ["C", "G"],
      },
      {
        name: "Kadayif",
        description: "",
        price: 4.5,
        allergens: ["A", "G", "L", "O"],
      },
      {
        name: "Baklava Antep Fıstıklı (3 Stk)",
        description: "",
        price: 4.9,
        allergens: ["E"],
      },
      {
        name: "Künefe",
        description: "",
        price: 7.9,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Katmer",
        description: "",
        price: 7.9,
        allergens: ["A", "C", "G"],
      },
      {
        name: "Dilim Pasta",
        description: "Kuchenstück.",
        price: 4.9,
        allergens: ["A", "C", "G"],
      },
    ],
  },
];
