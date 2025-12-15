import {
  Box,
  Heading,
  Text,
  Input,
  Textarea,
  Button,
  SimpleGrid,
  Alert,
} from "@chakra-ui/react";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Box p={10}>
      <Heading size="lg" mb={6} textAlign="center">Contáctanos</Heading>

      <Text fontSize="lg" mb={8} textAlign="center">Si tienes alguna pregunta o deseas más información, no dudes en ponerte en contacto con nosotros.</Text>

      <SimpleGrid columns={[1, 2]} spacing={10}>
        {/* Información de la clínica */}
        <Box>
          <Heading size="md" mb={4}>
            Clínica DermaPlus
          </Heading>
          <Text fontSize="lg">📍 Calle 123 #45-67</Text>
          <Text fontSize="lg">📞 300 123 4567</Text>
          <Text fontSize="lg">📧 contacto@dermaplus.com</Text>
          <Text fontSize="lg" mt={2}>🕒 Lunes a Viernes: 8:00 am - 6:00 pm</Text>
        </Box>

        {/* Formulario */}
        <Box bg="gray.50" p={6} borderRadius="md">
          {sent ? (
            <Alert status="success">
              Gracias por contactarnos. Te responderemos pronto.
            </Alert>
          ) : (
            <form onSubmit={handleSubmit}>
              <SimpleGrid columns={[1, 2]} spacing={4}>
                <Input placeholder="Nombre" required />
                <Input placeholder="Email" type="email" required />
              </SimpleGrid>

              <Input mt={4} placeholder="Asunto" required />
              <Textarea mt={4} placeholder="Mensaje" required />

              <Button mt={4} colorScheme="pink" type="submit">
                Enviar mensaje
              </Button>
            </form>
          )}
        </Box>
      </SimpleGrid>
    </Box>
  );
}
