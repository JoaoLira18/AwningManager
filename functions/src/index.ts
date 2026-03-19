import {setGlobalOptions} from "firebase-functions";

setGlobalOptions({maxInstances: 10});

import * as functions from "firebase-functions/v1";
import * as admin from "firebase-admin";

admin.initializeApp();

exports.onNewOrder = functions.firestore
  .document("orders/{orderId}")
  .onCreate(async (
    snap: functions.firestore.QueryDocumentSnapshot,
    context: functions.EventContext
  ) => {
    const order = snap.data();

    const usersSnapshot = await admin.firestore()
      .collection("users")
      .get();

    const tokens: string[] = [];
    usersSnapshot.forEach((doc) => {
      const token = doc.data().pushToken;
      if (token) tokens.push(token);
    });

    if (tokens.length === 0) return;

    const messages = tokens.map((token) => ({
      to: token,
      title: "Nova ordem de serviço 📋",
      body: `Nova ordem criada para ${order.client.client.name}`,
      data: {type: "order", id: context.params.orderId},
    }));

    await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(messages),
    });
  });
