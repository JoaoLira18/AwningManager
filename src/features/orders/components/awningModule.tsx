import { AppText, ChooseOption, Icon, PickerButton } from "@components/index";
import { useModal } from "shared/global/zustand/useModal";
import { t } from "i18next";
import { useEffect, useState } from "react";
import styled from "styled-components/native";
import { AwningModuleType } from "../types";

export enum AwningEnum {
    REFORM = "reform",
    CANVAS = "canvas",
    CURTAIN = "curtain",
    POLYCARBONATE = "polycarbonate",
    SHADING_SCREEN = "shading_screen",
}

enum PolycarbonateEnum {
    FIXED = "fixed",
    RETRACTABLE = "retractable",
}

enum CurtainEnum {
    COMMON = "common",
    COMMERCIAL = "commercial",
    COLLAPSIBLE = "collapsible",
    ARTICULATED = "articulated",
}

enum OperationalMethodEnum {
    NONE = "none",
    CRANK = "crank",
    SPRING = "spring",
    ENGINE = "engine",
}

interface AwningModuleProps {
    data: AwningModuleType,
    onChange: (val: Partial<AwningModuleType>) => void,
}

export const AwningModule = ({ data, onChange }: AwningModuleProps) => {

    const { showModal } = useModal()
    const { awningType, height, width, price } = data

    useEffect(() => {
        if (awningType.secondParam !== "") {
            onChange({
                awningType: {
                    firstParam: awningType.firstParam,
                    secondParam: "", thirdParam: ""
                }
            })
        }
    }, [awningType.firstParam])

    return <>
        <AwningDetailsWrapper>
            <TitleRow>
                <AppText tKey="awning_details" size="lg" weight="bold" />
                <Icon name="alert-circle" lib="feather" size={14} />
            </TitleRow>
            <PickerButton
                text={awningType.firstParam ? awningType.firstParam : "select_service_type"}
                onPress={() => showModal(
                    <ChooseOption
                        title="select_service_type"
                        selected={awningType.firstParam}
                        setItem={(val: string) => onChange({
                            awningType: {
                                firstParam: val,
                                secondParam: "",
                                thirdParam: ""
                            }
                        })}
                        items={[AwningEnum.REFORM, AwningEnum.CANVAS, AwningEnum.CURTAIN, AwningEnum.POLYCARBONATE, AwningEnum.SHADING_SCREEN]}
                    />
                )}
            />

            {
                (awningType.firstParam === AwningEnum.POLYCARBONATE || awningType.firstParam === AwningEnum.CURTAIN) &&
                <PickerButton
                    text={awningType.secondParam ? awningType.secondParam : "select_type"}
                    onPress={() => showModal(
                        <ChooseOption
                            title="select_type"
                            selected={awningType.secondParam}
                            items={
                                awningType.firstParam === AwningEnum.POLYCARBONATE
                                    ? [PolycarbonateEnum.FIXED, PolycarbonateEnum.RETRACTABLE]
                                    : [CurtainEnum.ARTICULATED, CurtainEnum.COLLAPSIBLE, CurtainEnum.COMMERCIAL, CurtainEnum.COMMON]
                            }
                            setItem={(val: string) => onChange({
                                awningType: {
                                    firstParam: awningType.firstParam,
                                    secondParam: val,
                                    thirdParam: ""
                                }
                            })}
                        />
                    )}
                />
            }

            {
                awningType.firstParam === AwningEnum.POLYCARBONATE && awningType.secondParam === PolycarbonateEnum.RETRACTABLE
                    ? <PickerButton
                        text={awningType.thirdParam ? awningType.thirdParam : "select_type"}
                        onPress={() => showModal(
                            <ChooseOption
                                title="select_type"
                                selected={awningType.thirdParam}
                                items={[OperationalMethodEnum.CRANK, OperationalMethodEnum.ENGINE, OperationalMethodEnum.NONE]
                                }
                                setItem={(val: string) => onChange({
                                    awningType: {
                                        firstParam: awningType.firstParam,
                                        secondParam: awningType.secondParam,
                                        thirdParam: val
                                    }
                                })}
                            />
                        )}
                    />
                    : awningType.firstParam === AwningEnum.CURTAIN && awningType.secondParam.length > 0 && awningType.secondParam !== CurtainEnum.COLLAPSIBLE
                        ? <PickerButton
                            text={awningType.thirdParam ? awningType.thirdParam : "select_type"}
                            onPress={() => showModal(
                                <ChooseOption
                                    title="select_type"
                                    selected={awningType.thirdParam}
                                    items={
                                        awningType.secondParam === CurtainEnum.ARTICULATED
                                            ? [OperationalMethodEnum.CRANK, OperationalMethodEnum.ENGINE]
                                            : [OperationalMethodEnum.CRANK, OperationalMethodEnum.SPRING]
                                    }
                                    setItem={(val: string) => onChange({
                                        awningType: {
                                            firstParam: awningType.firstParam,
                                            secondParam: awningType.secondParam,
                                            thirdParam: val
                                        }
                                    })}
                                />
                            )}
                        />
                        : <></>
            }
        </AwningDetailsWrapper>

        <AppText tKey="measurements" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
        <Row>
            <StyledInput
                value={width}
                keyboardType="numeric"
                onChangeText={(val) => onChange({ width: val })}
                placeholder={t("width_cm")}
            />
            <StyledInput
                value={height}
                keyboardType="numeric"
                onChangeText={(val) => onChange({ height: val })}
                placeholder={t("height_cm")}
            />
        </Row>
    </>
}

const Row = styled.View`
  gap: 12px;
  flex-direction: row;
`;

const AwningDetailsWrapper = styled.View`
  gap: 10px;
`;

const StyledInput = styled.TextInput.attrs(({ theme }) => ({
    placeholderTextColor: theme.colors.secondary,
}))`
  flex: 1;
  padding: 0 16px;
  min-height: 48px;
  max-height: 48px;
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.onBackground};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const TitleRow = styled.View`
  gap: 5px;
  padding-top: 24px;
  flex-direction: row;
  align-items: center;
  padding-bottom: 8px;
`;