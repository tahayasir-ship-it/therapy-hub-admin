import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { mockMCQs, scoringRanges } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Save } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { MCQuestion } from "@/data/mockData";

const categoryColors: Record<string, string> = {
  Stress: "bg-warning/15 text-warning border-warning/30",
  Anxiety: "bg-secondary/15 text-secondary border-secondary/30",
  Depression: "bg-destructive/15 text-destructive border-destructive/30",
};

const Assessments = () => {
  const [questions, setQuestions] = useState(mockMCQs);
  const [addOpen, setAddOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    question: "",
    category: "Stress" as MCQuestion["category"],
    options: [
      { text: "Not at all", value: 0 },
      { text: "Several days", value: 1 },
      { text: "More than half the days", value: 2 },
      { text: "Nearly every day", value: 3 },
    ],
  });
  const [ranges, setRanges] = useState(scoringRanges);
  const { toast } = useToast();

  const resetForm = () => {
    setForm({
      question: "",
      category: "Stress",
      options: [
        { text: "Not at all", value: 0 },
        { text: "Several days", value: 1 },
        { text: "More than half the days", value: 2 },
        { text: "Nearly every day", value: 3 },
      ],
    });
    setEditId(null);
  };

  const saveQuestion = () => {
    if (!form.question) return;
    if (editId) {
      setQuestions((prev) =>
        prev.map((q) => (q.id === editId ? { ...q, ...form } : q))
      );
      toast({ title: "Question updated" });
    } else {
      const newQ: MCQuestion = {
        id: `Q${String(questions.length + 1).padStart(3, "0")}`,
        ...form,
      };
      setQuestions((prev) => [...prev, newQ]);
      toast({ title: "Question added" });
    }
    resetForm();
    setAddOpen(false);
  };

  const editQuestion = (q: MCQuestion) => {
    setForm({ question: q.question, category: q.category, options: q.options });
    setEditId(q.id);
    setAddOpen(true);
  };

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    toast({ title: "Question deleted", variant: "destructive" });
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">MCQ & Assessment Management</h1>
          <p className="text-sm text-muted-foreground">{questions.length} questions configured</p>
        </div>
        <Dialog open={addOpen} onOpenChange={(open) => { setAddOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" />{editId ? "Edit" : "Add"} Question</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editId ? "Edit" : "Add New"} Question</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Question</Label>
                <Input
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  placeholder="Enter question text..."
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as MCQuestion["category"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Stress">Stress</SelectItem>
                    <SelectItem value="Anxiety">Anxiety</SelectItem>
                    <SelectItem value="Depression">Depression</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Options & Weights</Label>
                {form.options.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input
                      value={opt.text}
                      onChange={(e) => {
                        const opts = [...form.options];
                        opts[i] = { ...opts[i], text: e.target.value };
                        setForm({ ...form, options: opts });
                      }}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={opt.value}
                      onChange={(e) => {
                        const opts = [...form.options];
                        opts[i] = { ...opts[i], value: Number(e.target.value) };
                        setForm({ ...form, options: opts });
                      }}
                      className="w-20"
                    />
                  </div>
                ))}
              </div>
              <Button onClick={saveQuestion} className="w-full gap-2">
                <Save className="h-4 w-4" />
                {editId ? "Update" : "Save"} Question
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Scoring Ranges */}
      <div className="mb-6 rounded-xl border bg-card p-5 shadow-sm animate-fade-in">
        <h2 className="mb-3 text-sm font-semibold text-card-foreground">Scoring Ranges</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground mb-2">Low Risk</p>
            <div className="flex items-center gap-2">
              <Input type="number" value={ranges.low.min} onChange={(e) => setRanges({ ...ranges, low: { ...ranges.low, min: Number(e.target.value) } })} className="w-16 text-center" />
              <span className="text-muted-foreground">–</span>
              <Input type="number" value={ranges.low.max} onChange={(e) => setRanges({ ...ranges, low: { ...ranges.low, max: Number(e.target.value) } })} className="w-16 text-center" />
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground mb-2">Medium Risk</p>
            <div className="flex items-center gap-2">
              <Input type="number" value={ranges.medium.min} onChange={(e) => setRanges({ ...ranges, medium: { ...ranges.medium, min: Number(e.target.value) } })} className="w-16 text-center" />
              <span className="text-muted-foreground">–</span>
              <Input type="number" value={ranges.medium.max} onChange={(e) => setRanges({ ...ranges, medium: { ...ranges.medium, max: Number(e.target.value) } })} className="w-16 text-center" />
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground mb-2">High Risk</p>
            <div className="flex items-center gap-2">
              <Input type="number" value={ranges.high.min} onChange={(e) => setRanges({ ...ranges, high: { ...ranges.high, min: Number(e.target.value) } })} className="w-16 text-center" />
              <span className="text-muted-foreground">+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3 animate-fade-in">
        {questions.map((q) => (
          <div key={q.id} className="flex items-start justify-between rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">{q.id}</span>
                <Badge variant="outline" className={categoryColors[q.category]}>{q.category}</Badge>
              </div>
              <p className="text-sm font-medium text-card-foreground">{q.question}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.options.map((opt, i) => (
                  <span key={i} className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                    {opt.text} ({opt.value})
                  </span>
                ))}
              </div>
            </div>
            <div className="ml-4 flex gap-1">
              <Button variant="ghost" size="icon" onClick={() => editQuestion(q)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => deleteQuestion(q.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Assessments;
