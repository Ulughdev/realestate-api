export enum PropertyType {
  APARTMENT = "APARTMENT", // Kvartira
  HOUSE = "HOUSE", // Uy
  OFFICE = "OFFICE", // Ofis
  COMMERCIAL = "COMMERCIAL", // Tijoriy joy
  LAND = "LAND", // Yer uchastkasi
  GARAGE = "GARAGE", // Garaj
  WAREHOUSE = "WAREHOUSE", // Ombor
}

export enum PropertyPurpose {
  SALE = "SALE", // Sotish
  RENT = "RENT", // Uzoq muddatli ijara
  DAILY = "DAILY", // Kunlik ijara
}

export enum PropertyStatus {
  ACTIVE = "ACTIVE", // Faol
  SOLD = "SOLD", // Sotilgan
  RENTED = "RENTED", // Ijarada
  INACTIVE = "INACTIVE", // Nofaol
  DELETE = "DELETE", // O'chirilgan
}

export enum PropertyCondition {
  NEW = "NEW", // Yangi qurilish
  GOOD = "GOOD", // Yaxshi holat
  RENOVATED = "RENOVATED", // Ta'mirlangan
  OLD = "OLD", // Eski
}

export enum HeatingType {
  CENTRAL = "CENTRAL", // Markaziy
  GAS = "GAS", // Gaz
  ELECTRIC = "ELECTRIC", // Elektr
  NONE = "NONE", // Yo'q
}

export enum FurnishedType {
  FULL = "FULL", // To'liq mebellangan
  PARTIAL = "PARTIAL", // Qisman
  NONE = "NONE", // Mebelsiz
}
