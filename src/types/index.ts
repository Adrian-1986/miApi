export interface Character {
  id: string;
  name: string;
  alternate_names?: string[];
  species: string;
  gender: string;
  house: string;
  dateOfBirth?: string;
  yearOfBirth?: number;
  wizard?: boolean;
  ancestry?: string;
  patronus?: string;
  hogwartsStudent?: boolean;
  hogwartsStaff?: boolean;
  actor?: string;
  alive?: boolean;
  image?: string;
}

export interface Spell {
  id: string;
  name: string;
  description: string;
}

export interface House {
  id: string;
  name: string;
  founder?: string;
  ghost?: string;
  colors?: string[];
  animal?: string;
}

export interface ApiResponse<T> {
  data: T[];
  error?: string;
}
