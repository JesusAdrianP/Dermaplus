import { Box, Text, Heading } from "@chakra-ui/react";

export default function DashboardCard({ title, value, icon }) {
  return (
    <Box bg="white" p={6} borderRadius="xl" shadow="sm" _hover={{ shadow: "md" }} transition="all 0.2s">
        <Box color="pink.500" mb={2}>
            {icon}
        </Box>
        <Text fontSize="sm" color="gray.500">
            {title}
        </Text>
        <Heading size="lg">{value}</Heading>
    </Box>
  );
}
