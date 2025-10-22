import { AwningModuleType, OrderStatusEnum } from "../types";

type OrderClientType = {
  id: string;
  name: string;
  phone: string;
}

type CreatedAtType = {
  seconds: number;
  nanoseconds: number;
}

type SalesmanOrderType = {
  name: string;
  id: string;
}

type DocumentType = {
  uri: string;
  name: string;
  mimeType: string;
}

type ImageInfoType = {
  uri: string;
  fileName: string;
  mimeType: string;
}

interface CreateServiceOrder {
  notes?: string;
  fileUri?: string;
  [key: string]: any;
  file?: DocumentType;
  servicePrice: string;
  image?: ImageInfoType;
  status: OrderStatusEnum;
  client: OrderClientType;
  awnings: AwningModuleType[];
}

interface OrderType {
  id: string;
  notes?: string;
  [key: string]: any;
  file?: DocumentType;
  imagesUrl?: string[];
  servicePrice: string;
  status: OrderStatusEnum;
  client: OrderClientType;
  createdAt: CreatedAtType;
  salesman: SalesmanOrderType;
  awnings?: AwningModuleType[];
}

interface OrdersSummaryType {
  id: string;
  clientName: string;
  status: OrderStatusEnum;
  createdAt: CreatedAtType;
  salesman: SalesmanOrderType;
}

export { OrderType, CreateServiceOrder, DocumentType, ImageInfoType, OrdersSummaryType }