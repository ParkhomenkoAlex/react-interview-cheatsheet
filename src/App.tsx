import { Theme } from "@radix-ui/themes";

import Layout from "./components/Layout/Layout";

import "@radix-ui/themes/styles.css";
import "./styles/globals.css";

const App = () => {
  return (
      <Theme
          appearance="dark"
          accentColor="blue"
          grayColor="slate"
          radius="medium"
      >
        <Layout />
      </Theme>
  );
};

export default App;