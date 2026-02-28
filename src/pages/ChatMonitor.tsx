import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { mockChats } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, AlertTriangle, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const ChatMonitor = () => {
  const [search, setSearch] = useState("");
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false);

  const conversations = mockChats.reduce((acc, msg) => {
    const key = `${msg.patientName}-${msg.doctorName}`;
    if (!acc[key]) acc[key] = { patient: msg.patientName, doctor: msg.doctorName, messages: [] };
    acc[key].messages.push(msg);
    return acc;
  }, {} as Record<string, { patient: string; doctor: string; messages: typeof mockChats }>);

  const convList = Object.values(conversations).filter((c) => {
    if (showFlaggedOnly && !c.messages.some((m) => m.flagged)) return false;
    if (search) {
      const s = search.toLowerCase();
      return c.patient.toLowerCase().includes(s) || c.doctor.toLowerCase().includes(s) || c.messages.some((m) => m.message.toLowerCase().includes(s));
    }
    return true;
  });

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Chat Monitor</h1>
          <p className="text-sm text-muted-foreground">Monitor patient-doctor conversations</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFlaggedOnly(!showFlaggedOnly)}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
              showFlaggedOnly ? "border-destructive bg-destructive/10 text-destructive" : "border-border text-muted-foreground hover:bg-muted"
            )}
          >
            <AlertTriangle className="h-4 w-4" />
            Flagged Only
          </button>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search chats..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
        </div>
      </div>

      <div className="space-y-4 animate-fade-in">
        {convList.map((conv) => (
          <div key={`${conv.patient}-${conv.doctor}`} className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-card-foreground">{conv.patient}</span>
                <span className="text-muted-foreground">↔</span>
                <span className="text-sm text-muted-foreground">{conv.doctor}</span>
              </div>
              {conv.messages.some((m) => m.flagged) && (
                <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
                  <AlertTriangle className="mr-1 h-3 w-3" /> Contains Flagged
                </Badge>
              )}
            </div>
            <div className="space-y-3">
              {conv.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "rounded-lg p-3",
                    msg.sender === "patient" ? "bg-muted ml-0 mr-12" : "bg-accent ml-12 mr-0",
                    msg.flagged && "ring-1 ring-destructive/30"
                  )}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {msg.sender === "patient" ? msg.patientName : msg.doctorName}
                    </span>
                    <div className="flex items-center gap-2">
                      {msg.flagged && <AlertTriangle className="h-3 w-3 text-destructive" />}
                      <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                    </div>
                  </div>
                  <p className="text-sm">{msg.message}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default ChatMonitor;
