
export interface Topping {
  id: string;
  name: string;
  icon: JSX.Element;
  category: 'Fruta' | 'Doce' | 'Extra';
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  badgeId: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: JSX.Element;
}

export interface AcaiCreation {
  name: string;
  toppings: Topping[];
  qrCodeValue: string;
}

export interface Prize {
  text: string;
  color: string;
  id?: 'POINTS_50' | 'FREE_TOPPING' | 'DISCOUNT_10';
}
