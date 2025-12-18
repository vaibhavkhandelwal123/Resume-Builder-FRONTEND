import { MantineProvider } from "@mantine/core";
import AppRoutes from "./Components/AppRoutes";

const App = () => {
  return (
    <MantineProvider defaultColorScheme="dark">
      <div className="bg-gray-200 overflow-hidden">
        <AppRoutes />
      </div>
    </MantineProvider>
  );
};

export default App;
