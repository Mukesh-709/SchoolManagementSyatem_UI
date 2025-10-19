import { BrowserRouter as  Route } from "react-router";
import axios from "axios";


import Login from "./pages/Login";

export default function App() {



  return (
    <>

      <Route
        path="/Login"
        element={

          <Login />

        }
      />
      {/* </SipProvider> */}
      {/* </AuthProvider> */}
    </>
  );
}

// Old REST clickToCall helper (you’ll keep it only if you still need it)
export const clickToCall = async (payload: {
  token_id: string;
  phone_number: string;
  extension_number: string;
  extension_password: string;
  mask_cli?: string;
  immediate_response?: string;
}): Promise<any> => {
  try {
    const response = await axios.post(
      "/ccpl_api/v1.4/api/info/click2call",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*", // optional
        },
      }
    );
    console.log("ClickToCall response:", response.data);
    return response.data;
  } catch (error) {
    console.error("ClickToCall error:", error);
    throw error;
  }
};