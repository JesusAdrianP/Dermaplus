import {
  Box,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Input,
  Select,
  Textarea,
  Alert,
} from "@chakra-ui/react";
import { useState } from "react";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box>
      {/* HERO */}
      <Box textAlign="center" py={20} bg="pink.50">
        <Heading size="2xl">Cuida tu piel con especialistas</Heading>
        <Text mt={4} fontSize="lg">
          Tratamientos estéticos personalizados para tu bienestar
        </Text>
        <Button mt={6} colorScheme="pink" size="lg">
          Agenda tu cita
        </Button>
      </Box>

      {/* SERVICIOS */}
      <Box p={10}>
        <Heading mb={6}>Nuestros servicios</Heading>
        <SimpleGrid columns={[1, 3]} spacing={6}>
          <Box p={5} shadow="md" borderRadius="md">
            <Heading size="md">Limpieza facial</Heading>
            <Text mt={2}>Cuidado profundo y renovación de la piel</Text>
          </Box>
          <Box p={5} shadow="md" borderRadius="md">
            <Heading size="md">Botox</Heading>
            <Text mt={2}>Rejuvenecimiento facial seguro</Text>
          </Box>
          <Box p={5} shadow="md" borderRadius="md">
            <Heading size="md">Depilación láser</Heading>
            <Text mt={2}>Resultados duraderos y efectivos</Text>
          </Box>
        </SimpleGrid>
      </Box>

      {/* FORMULARIO */}
      <Box p={10} bg="gray.50">
        <Heading mb={6}>Regístrate</Heading>

        {submitted ? (
          <Alert status="success">
            Gracias por registrarte. Pronto nos contactaremos contigo.
          </Alert>
        ) : (
          <form onSubmit={handleSubmit}>
            <SimpleGrid columns={[1, 2]} spacing={4}>
              <Input placeholder="Nombre" required />
              <Input placeholder="Email" type="email" required />
              <Input placeholder="Teléfono" required />
              <Select required>
                <option value="">Tratamiento de interés</option>
                <option>Limpieza facial</option>
                <option>Botox</option>
                <option>Depilación láser</option>
              </Select>
            </SimpleGrid>
            <Textarea mt={4} placeholder="Mensaje" />
            <Button mt={4} colorScheme="pink" type="submit">
              Enviar
            </Button>
          </form>
        )}
      </Box>
    </Box>
  );
}
