// User Type based on RandomUser API
export interface User {
  id: number;
  name: string;
  email: string;
  phone_number: string;
  avatar?: string | null;
  created_at: string;
  updated_at: string;
  gender?: string;
  dob?: {
    date: string;
    age: number;
  };
  registered?: {
    date: string;
    age: number;
  };
  location?: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
  };
  cell?: string;
  nat?: string;
}

// RandomUser API Response Types
export interface RandomUserName {
  title: string;
  first: string;
  last: string;
}

export interface RandomUserLocation {
  street: {
    number: number;
    name: string;
  };
  city: string;
  state: string;
  country: string;
  postcode: string | number;
}

export interface RandomUserDob {
  date: string;
  age: number;
}

export interface RandomUserRegistered {
  date: string;
  age: number;
}

export interface RandomUserPicture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface RandomUserResult {
  gender: string;
  name: RandomUserName;
  location: RandomUserLocation;
  email: string;
  dob: RandomUserDob;
  registered: RandomUserRegistered;
  phone: string;
  cell: string;
  picture: RandomUserPicture;
  nat: string;
}

export interface RandomUserResponse {
  results: RandomUserResult[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}
