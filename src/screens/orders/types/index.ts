export type AwningModuleType = {
  id: string;
  width: string;
  price: string;
  height: string;
  awningType: {
    firstParam: string,
    secondParam: string,
    thirdParam: string,
  }
};

export enum OrderStatusFilterEnum {
  ALL = "all",
  CONCLUDED = "concluded", // black
  CANCELLED = "cancelled", // red
  IN_PROGRESS = "in_progress", // green
  WAITING_PAYMENT = "waiting_payment" // yellow
}

export enum OrderStatusEnum {
  CONCLUDED = "concluded", // black
  CANCELLED = "cancelled", // red
  IN_PROGRESS = "in_progress", // green
  WAITING_PAYMENT = "waiting_payment" // yellow
}

export enum ClientVisitStatusEnum {
  SCHEDULED = "scheduled", // green
  CANCELLED = "cancelled", // red
  CONCLUDED = "concluded", // black
  RESCHEDULED = "rescheduled", // yellow
}

export enum ServiceStatusEnum {
  CONCLUDED = "concluded", // black
  IN_PRODUCTION = "cancelled", // green
  WAITING_DELIVERY = "scheduled", // green
  WAITING_PRODUCTION = "scheduled", // green
  WAITING_PAYMENT = "waiting_payment" // yellow
}