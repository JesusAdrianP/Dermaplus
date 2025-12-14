import { Box, Heading, SimpleGrid } from "@chakra-ui/react";
import { Users, Activity, TrendingUp } from "lucide-react";

import DashboardCard from "../components/DashboardCard";
import PatientsByMonth from "../components/Charts/PatientsByMonth";
import TreatmentsChart from "../components/Charts/TreatmentsChart";
import ChannelsChart from "../components/Charts/ChannelsChart";

export default function Dashboard() {
  return (
    <Box p={10} bg="gray.50" minH="100vh">
      <Heading mb={6}>Dashboard</Heading>

      {/* Cards */}
      <SimpleGrid columns={[1, 3]} spacing={6} mb={10}>
        <DashboardCard
          title="Pacientes registrados"
          value="1,035"
          icon={<Users size={32} />}
        />
        <DashboardCard
          title="Tratamientos activos"
          value="4"
          icon={<Activity size={32} />}
        />
        <DashboardCard
          title="Canales de captación"
          value="3"
          icon={<TrendingUp size={32} />}
        />
      </SimpleGrid>

      {/* Gráficas */}
      <SimpleGrid columns={[1, 2]} spacing={6}>
        <PatientsByMonth />
        <TreatmentsChart />
        <ChannelsChart />
      </SimpleGrid>
    </Box>
  );
}
