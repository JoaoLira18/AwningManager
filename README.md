# 🏗️ Awning App

The **Awning App** is a mobile application built with **React Native** and **Expo** to help manage operations of an awning company.  
It provides tools for handling clients, service orders, and scheduling — all in one streamlined interface.

---

## 📱 Screens

- **Client List** – View all registered clients.
- **Add Client** – Add new clients with relevant details.
- **Service Orders** – Manage and monitor all service orders.
- **Add Service Order** – Create new orders quickly and efficiently.
- **Schedules** – Keep track of appointments and planned installations.
- **New Schedule** – Add new appointments and events.
- **Dashboard** – Get an overview of company metrics and upcoming activities.

---

## 🧩 Tech Stack

- **Framework:** React Native (with Expo)
- **Language:** TypeScript  
- **State Management:** Zustand  
- **Navigation:** React Navigation (Stack + Bottom Tabs)  
- **Authentication:** Firebase Authentication  
- **Storage:** Async Storage, Secure Store  
- **Localization:** i18next + Expo Localization  
- **Styling:** Styled Components  
- **UI Enhancements:**  
  - React Native Gesture Handler  
  - React Native Reanimated  
  - Toast Messages for feedback  

---

## 📸 Screenshots

| Dashboard | Client List | Service Orders |
|------------|--------------|----------------|
| ![Dashboard](link-to-dashboard-image) | ![Client List](link-to-client-list-image) | ![Service Orders](link-to-service-orders-image) |

| Add Client | Add Order | Schedule |
|-------------|------------|-----------|
| ![Add Client](link-to-add-client-image) | ![Add Order](link-to-add-order-image) | ![Schedule](link-to-schedule-image) |

*(Replace the image links above with your actual screenshot URLs)*

---

## ⚙️ Main Dependencies

```json
{
  "@react-native-async-storage/async-storage": "^2.2.0",
  "@react-native-firebase/auth": "^23.2.1",
  "@react-navigation/native": "^7.1.17",
  "@react-navigation/bottom-tabs": "^7.4.7",
  "@react-navigation/native-stack": "^7.3.26",
  "expo": "^54.0.0",
  "firebase": "^12.2.1",
  "i18next": "^25.5.2",
  "react-i18next": "^15.7.3",
  "styled-components": "^6.1.19",
  "zustand": "^5.0.8"
}
