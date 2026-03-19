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

export type SalesmanOrderType = {
  name: string;
  id: string;
}

export type UserType = {
  id: string;
  role: string;
  name: string;
}

type DocumentType = {
  uri: string;
  name: string;
  mimeType: string;
}

type DocumentTypePath = {
  uri: string;
  name: string;
  path: string;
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
  salesman?: SalesmanOrderType;
}

interface OrderType {
  id: string;
  notes?: string;
  [key: string]: any;
  createdAt: DateType;
  servicePrice: string;
  finishedAt?: DateType;
  status: OrderStatusEnum;
  file?: DocumentTypePath;
  client: OrderClientType;
  salesman: SalesmanOrderType;
  awnings?: AwningModuleType[];
  imagesUrl?: {
    urls: string[],
    paths: string[]
  };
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