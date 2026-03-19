import { t } from "i18next";
import React, { useEffect, useState } from "react";
import styled from "styled-components/native";
import { TouchableOpacity } from "react-native";
import { StackScreenProps } from "@react-navigation/stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { AwningModule } from "./awningModule";
import { ClientsPicker } from "./clientsPicker";
import { StackParamList } from "shared/navigation/types";
import { useModal } from "shared/global/zustand/useModal";
import { useToast } from "shared/global/zustand/useToast";
import { AwningModuleType, OrderStatusEnum } from "../types";
import { DocumentType, ImageInfoType, SalesmanOrderType, UserType } from "../repositories/types";
import { Icon, AppText, PickerButton, GoBack } from "@components/index";
import { ClientSummaryType } from "@features/clients/repositories/types";
import { createServiceOrder, pickImage, pickDocument, getUsers } from "../repositories";
import { SalesmanPicker } from "./salesmanPicker";

type OrdersProps = StackScreenProps<StackParamList, "NewServiceOrder">;

export const NewServiceOrder = ({ navigation }: OrdersProps) => {

  const { setToast } = useToast()
  const { showModal } = useModal()

  const [notes, setNotes] = useState("");
  const [price, setPrice] = useState("");
  const [salesman, setSalesman] = useState<UserType>();
  const [client, setClient] = useState<ClientSummaryType>();
  const [images, setImages] = useState<ImageInfoType[]>([]);
  const [awnings, setAwnings] = useState<AwningModuleType[]>([]);
  const [documentInfo, setDocumentInfo] = useState<DocumentType>();

  useEffect(() => {
    getUsers()
  }, [])

  const handleSubmit = () => {
    if (client &&
      price &&
      awnings.length > 0 &&
      awnings[0].awningType.firstParam !== ""
    ) {
      try {
        createServiceOrder({
          notes,
          awnings,
          images: images,
          salesman: salesman,
          file: documentInfo,
          servicePrice: price,
          status: OrderStatusEnum.IN_PROGRESS,
          client: {
            id: client.id,
            name: client.name,
            phone: client.phone,
          },
        })
        setToast("success", "order_created")
      } catch (error) {
        setToast("error", "order_not_created")
      }
      navigation.goBack()
    }
    else {
      setToast("warning", "missing_information")
    }
  };

  const addAwning = () => {
    setAwnings((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        width: "",
        height: "",
        price: "",
        awningType: {
          firstParam: "",
          secondParam: "",
          thirdParam: "",
        }
      },
    ]);
  };

  const removeLastAwning = () => {
    setAwnings((prev) => prev.slice(0, -1));
  };

  const updateAwning = (id: string, updated: Partial<AwningModuleType>) => {
    setAwnings((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updated } : a))
    );
  };

  const pickImageFromDevice = async () => {
    try {
      const val = await pickImage();
      if (val && val.uri) {
        setImages((prev) => [...prev, val]);
      }
    } catch (error) {
      console.log("Error picking image:", error);
    }
  };

  const handleDocumentUpload = async () => {
    await pickDocument()
      .then((val) => setDocumentInfo(val))
  }

  const UploadButton = ({ onPress, uploaded = false, text, uploadedText }: any) => {
    return <UploadTouchable onPress={onPress} wasUploaded={uploaded}>
      <AppText
        lineBreakMode="tail"
        style={{textAlign: 'center'}}
        size={"md"}
        tKey={uploaded ? uploadedText : text}
        color={uploaded ? "green" : "secondary"}
      />
      <Icon
        name={"upload"}
        lib="feather"
      />
    </UploadTouchable>
  }

  return (
    <Container>
      <Header>
        <GoBack />
        <AppText tKey="new_service_order" size="lg" weight="bold" />
      </Header>
      <KeyboardAwareScrollView
        enableOnAndroid
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <TitleRow>
          <AppText tKey="client" size="lg" weight="bold" />
          <Icon name="alert-circle" lib="feather" size={14} />
        </TitleRow>
        <PickerButton
          text={client ? client.name : "select_client"}
          onPress={() => showModal(<ClientsPicker setClient={setClient} />)}
        />

        <TitleRow>
          <AppText tKey="salesman" size="lg" weight="bold" />
          <Icon name="alert-circle" lib="feather" size={14} />
        </TitleRow>
        <PickerButton
          text={salesman ? salesman.name : "current_user"}
          onPress={() => showModal(<SalesmanPicker setSalesman={setSalesman} />)}
        />

        {
          awnings.map((awning) => (
            <AwningModule
              key={awning.id}
              data={awning}
              onChange={(updated) => updateAwning(awning.id, updated)}
            />
          ))
        }

        <Row>
          <AddAwning onPress={addAwning}>
            <Icon name={"add-circle-sharp"} lib="ionicons" color="onPrimary" style={{ paddingRight: 5 }} />
            <AppText tKey="add_awning" color="onPrimary" />
          </AddAwning>
          <AddAwning onPress={removeLastAwning}>
            <Icon name={"remove-circle-sharp"} lib="ionicons" color="onPrimary" style={{ paddingRight: 5 }} />
            <AppText tKey="remove_last" color="onPrimary" />
          </AddAwning>
        </Row>

        <TitleRow>
          <AppText tKey="service_price" size="lg" weight="bold" />
          <Icon name="alert-circle" lib="feather" size={14} />
        </TitleRow>
        <StyledInput
          placeholder={t("enter_service_price")}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <AppText tKey="additional_notes" size="lg" weight="bold" style={{ paddingTop: 24, paddingBottom: 8 }} />
        <StyledTextArea
          multiline
          value={notes}
          onChangeText={setNotes}
          placeholder={t("enter_additional_notes")}
        />

        <UploadContainer>
          <UploadButton
            text={"upload_image"}
            onPress={pickImageFromDevice}
            uploadedText={"image_uploaded"}
          // uploaded={Boolean(imageInfo?.uri)}
          />
          <UploadButton
            text={"upload_document"}
            onPress={handleDocumentUpload}
            uploadedText={"document_uploaded"}
            uploaded={Boolean(documentInfo?.uri)}
          />
        </UploadContainer>

        {
          images.map((image, index) =>
            <ContainerFile key={image.uri || index}>
              <RemoveImage onPress={() => setImages(prev => prev.filter((_, i) => i !== index))}>
                <Icon name={"close"} />
              </RemoveImage>
              <UploadedImage source={{ uri: image.uri }} resizeMode="contain" />
            </ContainerFile>
          )
        }
      </KeyboardAwareScrollView>

      <SubmitButton onPress={handleSubmit}>
        <AppText tKey="submit_order" color="onPrimary" weight="bold" />
      </SubmitButton>
    </Container>
  );
};

const Container = styled(SafeAreaView)`
  flex: 1;
  padding: 10px 16px 0 16px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Header = styled.View`
  margin-bottom: 10px;
  align-items: center;
  justify-content: center;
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

const StyledTextArea = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.secondary,
}))`
  padding: 12px;
  min-height: 100px;
  border-radius: 8px;
  margin-bottom: 20px;
  color:${({ theme }) => theme.colors.onSurface};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const SubmitButton = styled(TouchableOpacity)`
  padding: 16px;
  margin-top: 20px;
  border-radius: 8px;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const UploadContainer = styled.View`
  gap: 10px;
  width: 100%;
  height: 100px;
  margin-bottom: 20px;
  flex-direction: row;
`;

const UploadTouchable = styled.TouchableOpacity<{ wasUploaded: boolean }>`
  flex: 1;
  gap: 5px;
  border-width: 2px;
  border-radius: 5px;
  align-items: center;
  border-style: dashed;
  justify-content: center;
  border-color: ${({ theme, wasUploaded }) => wasUploaded ? theme.colors.green : theme.colors.secondary};
`;

const UploadedImage = styled.Image`
  width: 100%;
  height: 100%;
`;

const ContainerFile = styled.View`
  width: 100%;
  height: 200px;
  align-items: center;
  margin-bottom: 10px;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.onBackground};
`;

const RemoveImage = styled.TouchableOpacity`
  top: 5px;
  right: 5px;
  z-index: 2;
  width: 30px;
  height: 30px;
  align-items: center;
  border-radius: 15px;
  position: absolute;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const AddAwning = styled.TouchableOpacity`
  margin-top: 20px;
  padding: 10px 12px;
  border-radius: 5px;
  align-self: center;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  background-color: ${({ theme }) => theme.colors.primary};
`;

const Row = styled.TouchableOpacity`
  gap: 10px;
  align-items: center;
  flex-direction: row;
  justify-content: center;
`;

const TitleRow = styled.View`
  gap: 5px;
  padding-top: 24px;
  flex-direction: row;
  align-items: center;
  padding-bottom: 8px;
`;