
export interface ColorOption {
  name: string;
  hex: string;
  price: number;
  image: string;
}

export interface InteriorOption {
  name: string;
  material: string;
  price: number;
  swatch: string;
}

export interface WheelOption {
  name: string;
  size: number;
  price: number;
  icon: string;
}

export interface CarModel {
  id: string;
  name: string;
  basePrice: number;
  baseImage: string;
  colors: ColorOption[];
  interiors: InteriorOption[];
  wheels: WheelOption[];
}
