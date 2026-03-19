import React from "react";
import styled from "styled-components/native";
import { AppText } from "./appText";

interface SalesCommissionBoxProps {
  totalSales: number;
  salesmanName: string;
  commissionPercent: number;
}

export const SalesCommissionBox = ({ salesmanName, totalSales, commissionPercent }: SalesCommissionBoxProps) => {
  const commission = totalSales * (commissionPercent / 100);

  return (
    <Container>
      <Header>
        <AppText size="md" weight="bold" tKey="sales_commission" />
      </Header>

      <Content>
        <Row>
          <AppText size="sm" color="secondary" tKey="salesman" />
          <AppText size="sm" weight="bold" tKey={salesmanName} />
        </Row>

        <Row>
          <AppText size="sm" color="secondary" tKey="last_month_sales" />
          <AppText size="sm" weight="bold" translate={false}>R$ {totalSales.toFixed(2)}</AppText>
        </Row>

        <Divider />

        <Row>
          <AppText size="sm" color="secondary" tKey="commission" values={{percentage: commissionPercent}} />
          <CommissionText size="md" weight="bold" translate={false}>R$ {commission.toFixed(2)}</CommissionText>
        </Row>
      </Content>
    </Container>
  );
};

const Container = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  padding: 16px;
  margin: 8px 0;
  border: 1px solid ${({ theme }) => theme.colors.outline};
`;

const Header = styled.View`
  align-items: center;
  margin-bottom: 12px;
`;

const Content = styled.View`
  gap: 8px;
`;

const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const Divider = styled.View`
  height: 1px;
  background-color: ${({ theme }) => theme.colors.outline};
  margin: 4px 0;
`;

const CommissionText = styled(AppText)`
  color: ${({ theme }) => theme.colors.primary};
`;