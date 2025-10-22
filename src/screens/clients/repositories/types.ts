type createdAt = {
  type: string;
  seconds: number;
  nanoseconds: number;
}

interface AddClientProp {
  name: string;
  phone: string;
  email: string;
  address: string;
  observations: string;
}

interface ClientSummaryType {
  id: string;
  name: string;
  phone: string;
}

interface ClientType {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: createdAt;
  observations: string;
}

export { ClientSummaryType, AddClientProp, ClientType }