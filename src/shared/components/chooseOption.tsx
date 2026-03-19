import React from 'react';
import styled from 'styled-components/native';
import { useModal } from 'shared/global/zustand/useModal';

import { AppText } from './appText';

interface ChooseOptionProps {
    title: string;
    items: string[];
    selected: string
    setItem: (val: string) => void
}

export const ChooseOption = ({ title, items, selected, setItem }: ChooseOptionProps) => {
    const { hideModal } = useModal()

    return (
        <Container>
            <Line />
            <AppText tKey={title} size='xl' weight='bold' style={{ textAlign: "center", paddingVertical: 20 }} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {
                    items.map((item, index) => {
                        const checked = selected === item

                        return <Item key={index} onPress={() => {
                            setItem(item)
                            hideModal()
                        }}>
                            <AppText tKey={item} />
                            <Check checked={checked}>{checked && <Checked />}</Check>
                        </Item>
                    })
                }
            </ScrollView>
        </Container>
    );
}

const Container = styled.View`
    flex: 1;
    width: 100%;
`;

const Line = styled.View`
  width: 50px;
  height: 5px;
  border-radius: 5px;
  align-self: center;
  background-color: ${({ theme }) => theme.colors.secondary};
`;

const Item = styled.TouchableOpacity`
  width: 100%;
  height: 60px;
  border-width: 1px;
  border-width: 1px;
  padding: 6px 16px;
  flex-direction: row;
  border-radius: 10px;
  align-items: center;
  margin-bottom: 10px;
  justify-content: space-between;
  border-color: ${({ theme }) => theme.colors.outline};
`;

const Check = styled.View<{ checked: boolean }>`
    width: 25px;
    height: 25px;
    border-width: 3px;
    align-items: center;
    border-radius: 15px;
    justify-content: center;
    border-color: ${({ theme, checked }) => checked ? theme.colors.primary : theme.colors.outline};
`;

const Checked = styled.View`
    width: 6px;
    height: 6px;
    border-radius: 5px;
    justify-content: center;
    background-color: ${({ theme }) => theme.colors.primary};
`;

const ScrollView = styled.ScrollView`
`;