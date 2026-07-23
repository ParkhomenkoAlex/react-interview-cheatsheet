import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";

import "./styles/globals.css";

import App from "./App";
import InterviewProvider from "./context/InterviewProvider";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Theme
            appearance="dark"
            accentColor="blue"
            radius="medium"
        >
            <InterviewProvider>
                <App />
            </InterviewProvider>
        </Theme>
    </StrictMode>
);