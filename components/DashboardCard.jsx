import { Box, Text, Flex } from "@chakra-ui/react";

export default function DashboardCard({ title, value, icon }) {
  return (
    <Box p={5} bg="white" shadow="md" borderRadius="md">
      <Flex align="center" justify="space-between">
        <Box>
          <Text fontSize="sm" color="gray.500">
            {title}
          </Text>
          <Text fontSize="2xl" fontWeight="bold">
            {value}
          </Text>
        </Box>
        {icon}
      </Flex>
    </Box>
  );
}
