import {
  Box,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Input,
  Select,
  Textarea,
} from "@chakra-ui/react";
import { useState } from "react";
import { Sparkles, Droplet, Syringe } from "lucide-react";
import { treatments } from "@/data/dashboardData";

const services = [
  {
    title: "Limpieza facial",
    description: "Tratamientos especializados para una piel saludable y luminosa.",
    icon: <Sparkles size={32} />,
  },
  {
    title: "Botox",
    description: "Rejuvenecimiento facial seguro y profesional.",
    icon: <Syringe size={32} />,
  },
  {
    title: "Depilación láser",
    description: "Resultados duraderos con tecnología avanzada.",
    icon: <Droplet size={32} />,
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box>
      {/* HERO */}
      <Box textAlign="center" py={{ base: 16, md: 24 }} bgGradient="linear(to-b, pink.50, white)">
        <Heading size="2xl" mb={4}>
          Cuida tu piel con especialistas
        </Heading>
        <Text fontSize="lg" color="gray.600" mb={8}>
          Tratamientos estéticos personalizados para tu bienestar
        </Text>
        
        <Button size="lg" colorScheme="pink" borderRadius="full" px={10}>
          Agenda tu cita
        </Button>
      </Box>

      {/* SERVICIOS */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} mt={16}>
        {services.map((service) => (
          <Box
            key={service.title}
            bg="white"
            p={8}
            borderRadius="xl"
            shadow="sm"
            textAlign="center"
            _hover={{
              shadow: "md",
              transform: "translateY(-4px)",
            }}
            transition="all 0.2s"
          >
            <Box color="pink.500" mb={4}>
              {service.icon}
            </Box>

            <Heading size="md" mb={2}>
              {service.title}
            </Heading>

            <Text color="gray.600">
              {service.description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>


      {/* FORMULARIO */}
      <Box as="form" onSubmit={handleSubmit} bg="white" p={10} mt={20} borderRadius="xl" shadow="sm" maxW="700px" mx="auto">
        <Heading size="lg" mb={6} textAlign="center">Regístrate</Heading>
        
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
          <Input placeholder="Nombre" bg="gray.50" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value})} required/>
          <Input placeholder="Email" type="email" bg="gray.50" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value})} required/>
          <Input placeholder="Teléfono" type="tel" bg="gray.50" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value})} required/>
          <Select placeholder="Tratamiento de interés" bg="gray.50" value={formData.treatment} onChange={(e) => setFormData({ ...formData, treatment: e.target.value})} required>
            {treatments.map((t) => (
              <option key={t.value} value={t.value}>
                {t.name}
              </option>
            ))}
          </Select>
        </SimpleGrid>
        
        <Textarea mt={4} placeholder="Mensaje" bg="gray.50" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value})} required/>
        
        <Button mt={6} type="submit" colorScheme="pink" size="lg" width="100%" borderRadius="full">
          Enviar
        </Button>
        {submitted && (
          <Text mt={4} color="green.500" fontWeight="medium" textAlign="center">
            ¡Gracias! Hemos recibido tu información y te contactaremos pronto.
          </Text>
        )}
      </Box>
    </Box>
  );
}
