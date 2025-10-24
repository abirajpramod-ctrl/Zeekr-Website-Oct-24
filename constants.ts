import type { CarModel } from './types';

export const ZEEKR_MODELS: CarModel[] = [
  {
    id: '001',
    name: 'Zeekr 001',
    basePrice: 58000,
    baseImage: 'https://picsum.photos/seed/zeekr001/1200/800',
    colors: [
      { name: 'Stellar Black', hex: '#1a1a1a', price: 0, image: 'https://picsum.photos/seed/001black/1200/800' },
      { name: 'Cosmic Silver', hex: '#c0c0c0', price: 800, image: 'https://picsum.photos/seed/001silver/1200/800' },
      { name: 'Electric Blue', hex: '#0077b6', price: 800, image: 'https://picsum.photos/seed/001blue/1200/800' },
      { name: 'Phantom White', hex: '#f5f5f5', price: 800, image: 'https://picsum.photos/seed/001white/1200/800' },
    ],
    interiors: [
      { name: 'Obsidian Black', material: 'Vegan Leather', price: 0, swatch: '#1a1a1a' },
      { name: 'Lunar Grey', material: 'Alcantara', price: 1500, swatch: '#808080' },
      { name: 'Polar White', material: 'Nappa Leather', price: 2500, swatch: '#fafafa' },
    ],
    wheels: [
      { name: '20" Aero', size: 20, price: 0, icon: 'https://picsum.photos/seed/wheel1/100/100' },
      { name: '21" Blade', size: 21, price: 2000, icon: 'https://picsum.photos/seed/wheel2/100/100' },
      { name: '22" Turbine', size: 22, price: 3500, icon: 'https://picsum.photos/seed/wheel3/100/100' },
    ],
  },
  {
    id: '7X',
    name: 'Zeekr 7X',
    basePrice: 65000,
    baseImage: 'https://picsum.photos/seed/zeekr7X/1200/800',
    colors: [
      { name: 'Galaxy Grey', hex: '#36454F', price: 0, image: 'https://picsum.photos/seed/7Xgrey/1200/800' },
      { name: 'Photon Red', hex: '#c81d25', price: 1200, image: 'https://picsum.photos/seed/7Xred/1200/800' },
      { name: 'Azure Blue', hex: '#007FFF', price: 1200, image: 'https://picsum.photos/seed/7Xazure/1200/800' },
    ],
    interiors: [
      { name: 'Charcoal Black', material: 'Vegan Leather', price: 0, swatch: '#36454F' },
      { name: 'Cream White', material: 'Nappa Leather', price: 2800, swatch: '#FFFDD0' },
    ],
    wheels: [
      { name: '21" Vector', size: 21, price: 0, icon: 'https://picsum.photos/seed/wheel4/100/100' },
      { name: '22" Vortex', size: 22, price: 2500, icon: 'https://picsum.photos/seed/wheel5/100/100' },
    ],
  },
  {
    id: 'X',
    name: 'Zeekr X',
    basePrice: 45000,
    baseImage: 'https://picsum.photos/seed/zeekrX/1200/800',
    colors: [
      { name: 'Urban Grey', hex: '#838996', price: 0, image: 'https://picsum.photos/seed/Xgrey/1200/800' },
      { name: 'Cyber Orange', hex: '#ff7f00', price: 700, image: 'https://picsum.photos/seed/Xorange/1200/800' },
      { name: 'Glacier White', hex: '#ffffff', price: 700, image: 'https://picsum.photos/seed/Xwhite/1200/800' },
    ],
    interiors: [
      { name: 'Graphite', material: 'Sustainable Fabric', price: 0, swatch: '#383428' },
      { name: 'Indigo', material: 'Vegan Leather', price: 1200, swatch: '#4B0082' },
    ],
    wheels: [
      { name: '19" Cyber', size: 19, price: 0, icon: 'https://picsum.photos/seed/wheel6/100/100' },
      { name: '20" Pulse', size: 20, price: 1800, icon: 'https://picsum.photos/seed/wheel7/100/100' },
    ],
  },
];

export const PRE_OWNED_CARS = [
    {
        id: 'po1',
        model: 'Zeekr 001',
        year: 2023,
        variant: 'Performance',
        price: 48000,
        mileage: 15000,
        warrantyLeft: '3 Years',
        image: 'https://picsum.photos/seed/preowned1/600/400'
    },
    {
        id: 'po2',
        model: 'Zeekr X',
        year: 2024,
        variant: 'Long Range',
        price: 42000,
        mileage: 5000,
        warrantyLeft: '4.5 Years',
        image: 'https://picsum.photos/seed/preowned2/600/400'
    },
    {
        id: 'po3',
        model: 'Zeekr 7X',
        year: 2023,
        variant: 'AWD',
        price: 59000,
        mileage: 22000,
        warrantyLeft: '2.5 Years',
        image: 'https://picsum.photos/seed/preowned3/600/400'
    },
    {
        id: 'po4',
        model: 'Zeekr 001',
        year: 2024,
        variant: 'Long Range',
        price: 55000,
        mileage: 8000,
        warrantyLeft: '4 Years',
        image: 'https://picsum.photos/seed/preowned4/600/400'
    }
];