import { Flex, Heading, Link, HStack } from "@chakra-ui/react";
import NextLink from "next/link";

export default function Header() {
  return (
    <Flex
      as="header"
      px={10}
      py={4}
      align="center"
      justify="space-between"
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.200"
      position="sticky"
      top={0}
      zIndex={10}
    >
      <Heading size="md" color="pink.500">
        DermaPlus
      </Heading>

      <HStack spacing={6}>
        <Link as={NextLink} href="/" _hover={{ color: "pink.500" }}>
          Inicio
        </Link>
        <Link as={NextLink} href="/contact" _hover={{ color: "pink.500" }}>
          Contacto
        </Link>
        <Link as={NextLink} href="/dashboard" _hover={{ color: "pink.500" }}>
          Dashboard
        </Link>
      </HStack>
    </Flex>
  );
}
