import { Box } from "@chakra-ui/react";
import Header from "./Header";

export default function Layout({ children }) {
  return (
    <Box>
      <Header />
      <Box as="main">{children}</Box>
    </Box>
  );
}
