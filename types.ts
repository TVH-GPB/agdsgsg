
export enum EquipmentStatus {
  Available = 'Sẵn sàng',
  InUse = 'Đang sử dụng',
  Maintenance = 'Đang bảo trì',
  Retired = 'Đã thanh lý',
}

export interface Equipment {
  id: string;
  name: string;
  category: string;
  status: EquipmentStatus;
  location: string;
  purchaseDate: string;
  notes?: string;
  description?: string;
}
