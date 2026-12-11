export interface UserGeo {
  lat: string
  lng: string
}

export interface UserAddress {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: UserGeo
}

export interface UserCompany {
  name: string
  catchPhrase: string
  bs: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: UserAddress
  company: UserCompany
}

export type SearchScope = "all" | "name" | "username" | "email"

export type SortKey = "id" | "name" | "username"

export type SortDirection = "asc" | "desc"

export interface SortConfig {
  key: SortKey
  direction: SortDirection
}
