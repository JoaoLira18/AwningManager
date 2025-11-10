import { AwningModuleType, OrderStatusEnum } from "../types";

type OrderClientType = {
  id: string;
  name: string;
  phone: string;
}

type DateType = {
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
  createdAt: DateType;
  salesman: SalesmanOrderType;
  awnings?: AwningModuleType[];
}

interface OrdersSummaryType {
  id: string;
  clientName: string;
  createdAt: DateType;
  finishedAt: DateType;
  servicePrice: string;
  status: OrderStatusEnum;
  salesman: SalesmanOrderType;
}

export { OrderType, CreateServiceOrder, DocumentType, ImageInfoType, OrdersSummaryType }