import { useState } from "react";
import styled from "styled-components/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";

import { OrdersPicker } from "./ordersPicker";
import { getAllUsers } from "../repositories";
import { useModal } from "shared/global/zustand/useModal";
import { useToast } from "shared/global/zustand/useToast";
import { UserRoleEnum, UserType } from "shared/global/zustand/useUserStore";
import { OrdersSummaryType } from "@features/orders/repositories/types";
import { ClientSummaryType } from "@features/clients/repositories/types";
import { ClientsPicker } from "@features/orders/components/clientsPicker";
import { AppText, ChooseOption, GoBack, PickerButton } from "@components/index";
import { Platform } from "react-native";
import { formatDate } from "shared/services/format/dateFormat";

enum EventEnum {
    SERVICE = "service",
    VISIT = "client_visit"
}

enum DayPeriodEnum {
    MORNING = "morning",
    AFTERNOON = "afternoon",
    EVENING = "evening",
}

export const NewSchedule = () => {
    const { setToast } = useToast()

    const [date, setDate] = useState(new Date());
    const [showCalendarAndroid, setShowCalendarAndroid] = useState(false)
    const [salesman, setSalesman] = useState<{ id: string, name: string }>()
    const [salesmanList, setSalesmanList] = useState<Omit<UserType, "email">[]>()

    const { showModal, hideModal } = useModal()
    const [event, setEvent] = useState<EventEnum | string>("")
    const [dayPeriod, setDayPeriod] = useState<DayPeriodEnum | string>("")

    const [order, setOrder] = useState<OrdersSummaryType>()
    const [client, setClient] = useState<ClientSummaryType>()

    const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
        Platform.OS === "android" && setShowCalendarAndroid(false)
        if (selectedDate) setDate(selectedDate);
    };

    const handleSubmit = () => {
        if (salesman?.name && event !== "" && dayPeriod !== "" && (order?.id || client?.id)) {
            setToast("warning", "The form is missing information")
        }
        console.log("SUBMITTED") // Make the logic to save the form remotely
    }

    const getAllSalesman = () => {
        getAllUsers()
            .then((users) => {
                const allSalesman = users.filter((user) => user.role === UserRoleEnum.SALESMAN)
                setSalesmanList(allSalesman)
            })
            .catch((err) => console.log(err))
    }

    // useEffect(() => {
    //     getAllSalesman()
    // }, [])

    return <Container>
        <Header>
            <GoBack />
            <AppText tKey="add_schedule" size="lg" color="onBackground" weight="bold" />
        </Header>
        <KeyboardAwareScrollView
            enableOnAndroid
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
        >

            <AppText tKey="select_schedule_type" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
            <PickerButton
                text={event ? event : "select_type"}
                onPress={() => showModal(
                    <ChooseOption
                        selected={event}
                        title={"select_schedule_type"}
                        items={[EventEnum.VISIT, EventEnum.SERVICE]}
                        setItem={(val: string) => setEvent(val)}
                    />
                )}
            />
            {
                event === EventEnum.SERVICE
                    ? <>
                        <AppText tKey="select_client_order" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
                        <PickerButton
                            text={order?.clientName ? order.clientName : "select_order"}
                            onPress={() => showModal(
                                <OrdersPicker setOrder={setOrder} />
                            )}
                        />
                    </>
                    : event === EventEnum.VISIT &&
                    <ContainerSecondary>
                        <AppText tKey="select_client" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
                        <PickerButton
                            text={client?.name ? client.name : "select_client"}
                            onPress={() => showModal(
                                <ClientsPicker setClient={setClient} />
                            )}
                        />
                        <AppText tKey="select_salesman" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
                        <PickerButton
                            text={salesman?.name ? salesman.name : "select_salesman"}
                            onPress={() => showModal(
                                <SalesmanListWrapper>
                                    <Line />
                                    <AppText tKey="select_salesman" size="xl" weight="bold" style={{ paddingVertical: 15, alignSelf: "center" }} />
                                    {
                                        salesmanList?.map((item, index) =>
                                            <Salesman
                                                key={index}
                                                onPress={() => {
                                                    setSalesman({ name: item.name, id: item.id })
                                                    hideModal()
                                                }}
                                            >
                                                <AppText tKey={item.name} />
                                            </Salesman>
                                        )
                                    }
                                </SalesmanListWrapper>
                            )}
                        />
                    </ContainerSecondary>
            }

            <AppText tKey="select_day_time" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
            <PickerButton
                text={dayPeriod ? dayPeriod : "select_day_time"}
                onPress={() => showModal(
                    <ChooseOption
                        selected={dayPeriod}
                        title={"select_schedule_type"}
                        items={[DayPeriodEnum.MORNING, DayPeriodEnum.AFTERNOON, DayPeriodEnum.EVENING]}
                        setItem={(val: string) => setDayPeriod(val)}
                    />
                )}
            />

            <AppText tKey="select_date" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
            {
                Platform.OS === "ios"
                    ? <CalendarContainer>
                        <DateTimePicker
                            value={date}
                            mode="date"
                            display={"inline"}
                            onChange={onChange}
                        />
                    </CalendarContainer>
                    : <PickerButton text={formatDate(date)} onPress={() => setShowCalendarAndroid(true)} />
            }

            {
                showCalendarAndroid && <DateTimePicker
                    mode="date"
                    value={date}
                    onChange={onChange}
                    display={"calendar"}
                    onTouchCancel={() => setShowCalendarAndroid(false)}
                />
            }

        </KeyboardAwareScrollView>
        <SubmitButton onPress={handleSubmit}>
            <AppText tKey="submit_schedule" color="onPrimary" weight="bold" />
        </SubmitButton>
    </Container >
}

const Container = styled(SafeAreaView)`
    flex: 1;
    padding: 10px;
    background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  margin-bottom: 10px;
  align-items: center;
  justify-content: center;
`;

const CalendarContainer = styled.View`
    width: 100%;
    align-items: center;
    justify-content: center;
`;

const SubmitButton = styled.TouchableOpacity`
  padding: 16px;
  margin-top: 20px;
  border-radius: 8px;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const SalesmanListWrapper = styled.View`
    height: 100%;
`;

const Salesman = styled.TouchableOpacity`
  min-height: 62px;
  padding: 12px 16px;
  margin-bottom: 5px;
  align-items: center;
  border-radius: 12px;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const Line = styled.View`
  width: 50px;
  height: 5px;
  border-radius: 5px;
  align-self: center;
  background-color: ${({ theme }) => theme.colors.secondary};
`;

const ContainerSecondary = styled.View`
    margin-left: 10px;
`;