import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store, persistor } from "../store/store.js";
import { PersistGate } from "redux-persist/integration/react";
import "./index.css";

import {
  Home,
  Login,
  AddListing,
  UpdateListing,
  AllListing,
  Listing,
  UserSignUp,
  OwnerSignUp,
  OwnerDashboard,
  AuthLayout,
  NeedAcessLayout,
} from "./components/index.js";

const root = createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <BrowserRouter>
        <Routes>
          {/* Standalone Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/userSignup" element={<UserSignUp />} />
          <Route path="/ownerSignup" element={<OwnerSignUp />} />

          {/* App Layout */}
          <Route path="/" element={<App />}>
            <Route
              path="home"
              element={
                <AuthLayout>
                  <Home />
                </AuthLayout>
              }
            />
            <Route
              path="allListings"
              element={
                <AuthLayout>
                  <AllListing />
                </AuthLayout>
              }
            />
            <Route
              path="myListings"
              element={
                <AuthLayout>
                  <NeedAcessLayout>
                    <OwnerDashboard />
                  </NeedAcessLayout>
                </AuthLayout>
              }
            />
            <Route
              path="listing/:listingId"
              element={
                <AuthLayout>
                  <Listing />
                </AuthLayout>
              }
            />
            <Route
              path="createListing"
              element={
                <AuthLayout>
                  <NeedAcessLayout>
                    <AddListing />
                  </NeedAcessLayout>
                </AuthLayout>
              }
            />
            <Route
              path="updateListing/:listingId"
              element={
                <AuthLayout>
                  <NeedAcessLayout>
                    <UpdateListing />
                  </NeedAcessLayout>
                </AuthLayout>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </PersistGate>
  </Provider>
);
