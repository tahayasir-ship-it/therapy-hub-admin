import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import StatusBadge from "@/components/StatusBadge";
import { mockDoctors } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Star, UserCheck, UserX, Plus } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { Doctor } from "@/data/mockData";

const Doctors = () => {
  const [doctors, setDoctors] = useState(mockDoctors);
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [newDoc, setNewDoc] = useState({ name: "", specialization: "", email: "", phone: "" });
  const { toast } = useToast();

  const filtered = doctors.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    setDoctors((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const next = d.status === "Active" ? "Inactive" : d.status === "Pending" ? "Active" : "Active";
        return { ...d, status: next as Doctor["status"] };
      })
    );
    toast({ title: "Doctor status updated" });
  };

  const addDoctor = () => {
    if (!newDoc.name || !newDoc.email) return;
    const doc: Doctor = {
      id: `D${String(doctors.length + 1).padStart(3, "0")}`,
      ...newDoc,
      status: "Pending",
      patientsCount: 0,
      avgResponseTime: "—",
      rating: 0,
      availability: "Pending Approval",
    };
    setDoctors((prev) => [...prev, doc]);
    setNewDoc({ name: "", specialization: "", email: "", phone: "" });
    setAddOpen(false);
    toast({ title: "Doctor added successfully" });
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Doctor Management</h1>
          <p className="text-sm text-muted-foreground">{doctors.length} registered doctors</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search doctors..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2"><Plus className="h-4 w-4" />Add Doctor</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Add New Doctor</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={newDoc.name} onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })} placeholder="Dr. Jane Doe" />
                </div>
                <div className="space-y-2">
                  <Label>Specialization</Label>
                  <Input value={newDoc.specialization} onChange={(e) => setNewDoc({ ...newDoc, specialization: e.target.value })} placeholder="Cognitive Behavioral Therapy" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={newDoc.email} onChange={(e) => setNewDoc({ ...newDoc, email: e.target.value })} placeholder="jane@smarttherapy.com" />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input value={newDoc.phone} onChange={(e) => setNewDoc({ ...newDoc, phone: e.target.value })} placeholder="+1 555-0100" />
                </div>
                <Button onClick={addDoctor} className="w-full">Add Doctor</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-xl border bg-card shadow-sm animate-fade-in">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Specialization</TableHead>
              <TableHead>Patients</TableHead>
              <TableHead>Avg Response</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.specialization}</TableCell>
                <TableCell>{d.patientsCount}</TableCell>
                <TableCell className="text-sm">{d.avgResponseTime}</TableCell>
                <TableCell>
                  {d.rating > 0 ? (
                    <span className="flex items-center gap-1 text-sm">
                      <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                      {d.rating}
                    </span>
                  ) : "—"}
                </TableCell>
                <TableCell><StatusBadge status={d.status} /></TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => toggleStatus(d.id)}>
                    {d.status === "Active" ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4 text-success" />}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
};

export default Doctors;
