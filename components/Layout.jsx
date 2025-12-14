import { Box, Flex, Heading, Button, Link } from "@chakra-ui/react";
import NextLink from "next/link";

export default function Layout({ children }) {
  return (
    <Box>
      <Flex
        as="header"
        px={10}
        py={4}
        align="center"
        justify="space-between"
        bg="pink.500"
        color="white"
      >
        <Heading size="md">DermaPlus</Heading>

        <Flex gap={4}>
          <Link as={NextLink} href="/">
            Inicio
          </Link>
          <Link as={NextLink} href="/contact">
            Contacto
          </Link>
          <Button
            as={NextLink}
            href="/dashboard"
            size="sm"
            colorScheme="blackAlpha"
          >
            Dashboard
          </Button>
        </Flex>
      </Flex>

      <Box as="main">{children}</Box>
    </Box>
  );
}
