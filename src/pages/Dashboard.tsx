import AdminLayout from "@/components/AdminLayout";
import StatCard from "@/components/StatCard";
import RiskBadge from "@/components/RiskBadge";
import StatusBadge from "@/components/StatusBadge";
import { mockPatients, mockDoctors, mockAppointments, mockChats } from "@/data/mockData";
import {
  Users,
  Stethoscope,
  ClipboardList,
  AlertTriangle,
  Calendar,
  MessageSquare,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Dashboard = () => {
  const highRisk = mockPatients.filter((p) => p.riskLevel === "High");
  const pendingAppts = mockAppointments.filter((a) => a.status === "Pending");
  const flaggedChats = mockChats.filter((c) => c.flagged);

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">System overview and real-time statistics</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard title="Total Patients" value={mockPatients.length} icon={<Users className="h-5 w-5" />} />
        <StatCard title="Total Doctors" value={mockDoctors.length} icon={<Stethoscope className="h-5 w-5" />} />
        <StatCard title="Assessments" value={mockPatients.length} icon={<ClipboardList className="h-5 w-5" />} />
        <StatCard title="High Risk" value={highRisk.length} icon={<AlertTriangle className="h-5 w-5" />} variant="danger" />
        <StatCard title="Pending Appts" value={pendingAppts.length} icon={<Calendar className="h-5 w-5" />} variant="warning" />
        <StatCard title="Flagged Chats" value={flaggedChats.length} icon={<MessageSquare className="h-5 w-5" />} variant="danger" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* High Risk Patients */}
        <div className="rounded-xl border bg-card p-5 shadow-sm animate-fade-in">
          <h2 className="mb-4 text-lg font-semibold text-card-foreground flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            High-Risk Patients
          </h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Doctor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {highRisk.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell><RiskBadge level={p.riskLevel} /></TableCell>
                  <TableCell className="text-sm text-muted-foreground">{p.assignedDoctor}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Recent Appointments */}
        <div className="rounded-xl border bg-card p-5 shadow-sm animate-fade-in">
          <h2 className="mb-4 text-lg font-semibold text-card-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Recent Appointments
          </h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAppointments.slice(0, 5).map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.patientName}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{a.doctorName}</TableCell>
                  <TableCell><StatusBadge status={a.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
