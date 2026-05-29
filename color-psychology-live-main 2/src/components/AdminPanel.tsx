import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, GripVertical, RotateCcw, ArrowLeft, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePalettes, type PaletteInput } from "@/context/PaletteContext";
import type { Palette } from "@/dataset/palettes";

interface AdminPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type View = "list" | "form";

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const emptyForm: PaletteInput = {
  name: "",
  category: "",
  description: "",
  colors: ["#000000", "#FFFFFF"],
};

const AdminPanel = ({ open, onOpenChange }: AdminPanelProps) => {
  const { palettes, addPalette, updatePalette, deletePalette, resetPalettes } = usePalettes();

  const [view, setView] = useState<View>("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PaletteInput>(emptyForm);

  // Reset to the list view whenever the dialog is reopened.
  useEffect(() => {
    if (open) {
      setView("list");
      setEditingId(null);
    }
  }, [open]);

  const startAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setView("form");
  };

  const startEdit = (palette: Palette) => {
    setForm({
      name: palette.name,
      category: palette.category,
      description: palette.description,
      colors: [...palette.colors],
    });
    setEditingId(palette.id);
    setView("form");
  };

  const updateColor = (idx: number, value: string) => {
    setForm((f) => ({
      ...f,
      colors: f.colors.map((c, i) => (i === idx ? value : c)),
    }));
  };

  const addColor = () => setForm((f) => ({ ...f, colors: [...f.colors, "#888888"] }));

  const removeColor = (idx: number) =>
    setForm((f) => ({ ...f, colors: f.colors.filter((_, i) => i !== idx) }));

  const handleSave = () => {
    const name = form.name.trim();
    const category = form.category.trim();
    const description = form.description.trim();
    const colors = form.colors.map((c) => c.trim()).filter(Boolean);

    if (!name) return toast.error("Please enter a palette name");
    if (colors.length < 2) return toast.error("Add at least two colors");
    const invalid = colors.find((c) => !HEX_RE.test(c));
    if (invalid) return toast.error(`"${invalid}" is not a valid hex code`);

    const payload: PaletteInput = {
      name,
      category: category || "Custom",
      description: description || "A custom palette.",
      colors: colors.map((c) => c.toUpperCase()),
    };

    if (editingId) {
      updatePalette(editingId, payload);
      toast.success("Palette updated");
    } else {
      addPalette(payload);
      toast.success("Palette added");
    }
    setView("list");
    setEditingId(null);
  };

  const handleDelete = (palette: Palette) => {
    if (window.confirm(`Delete "${palette.name}"? This cannot be undone.`)) {
      deletePalette(palette.id);
      toast.success("Palette deleted");
    }
  };

  const handleReset = () => {
    if (window.confirm("Reset all palettes back to the original demo set?")) {
      resetPalettes();
      toast.success("Palettes reset to defaults");
      setView("list");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <ShieldCheck className="w-5 h-5 text-primary" />
            {view === "list"
              ? "Admin · Palette Manager"
              : editingId
              ? "Edit Palette"
              : "Add Palette"}
          </DialogTitle>
          <DialogDescription>
            {view === "list"
              ? "Add, edit or remove palettes shown in the Palette Library."
              : "Set a name, category, description and the hex colors for this palette."}
          </DialogDescription>
        </DialogHeader>

        {view === "list" ? (
          <>
            <div className="flex items-center gap-2">
              <button
                onClick={startAdd}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-display font-semibold text-primary-foreground transition-all hover:opacity-90"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Plus className="w-4 h-4" />
                New palette
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset defaults
              </button>
              <span className="ml-auto text-xs text-muted-foreground">
                {palettes.length} palette{palettes.length === 1 ? "" : "s"}
              </span>
            </div>

            <ScrollArea className="flex-1 -mx-2 px-2">
              <div className="flex flex-col gap-2 py-1">
                {palettes.map((palette) => (
                  <div
                    key={palette.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-border/60 bg-card/60"
                  >
                    <div className="flex rounded-lg overflow-hidden shrink-0 border border-border/50">
                      {palette.colors.map((c) => (
                        <span
                          key={c}
                          className="w-5 h-9"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-foreground truncate">
                          {palette.name}
                        </span>
                        <Badge variant="secondary" className="shrink-0 text-[10px]">
                          {palette.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {palette.colors.length} colors
                      </p>
                    </div>
                    <button
                      onClick={() => startEdit(palette)}
                      className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(palette)}
                      className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {palettes.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No palettes. Click “New palette” to add one.
                  </p>
                )}
              </div>
            </ScrollArea>
          </>
        ) : (
          <ScrollArea className="flex-1 -mx-2 px-2">
            <div className="flex flex-col gap-4 py-1">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="p-name">Name</Label>
                  <Input
                    id="p-name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Royal Luxury"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="p-category">Category</Label>
                  <Input
                    id="p-category"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    placeholder="Luxury"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="p-desc">Description</Label>
                <Textarea
                  id="p-desc"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Short note on the mood / use case."
                  rows={2}
                />
              </div>

              <div className="flex flex-col gap-2 h-56">
                <div className="flex items-center justify-between">
                  <Label>Colors</Label>
                  <button
                    onClick={addColor}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:opacity-80"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add color
                  </button>
                </div>
                <ScrollArea className="flex-1 border border-border/50 rounded-lg -mx-2 px-2">
                  <div className="flex flex-col gap-2 py-1">
                    {form.colors.map((color, idx) => {
                      const valid = HEX_RE.test(color.trim());
                      return (
                        <div key={idx} className="flex items-center gap-2 pr-3">
                          <GripVertical className="w-4 h-4 text-muted-foreground/50 shrink-0" />
                          <input
                            type="color"
                            value={valid ? color : "#000000"}
                            onChange={(e) => updateColor(idx, e.target.value.toUpperCase())}
                            className="w-9 h-9 rounded-lg border border-border bg-transparent cursor-pointer shrink-0"
                            title="Pick color"
                          />
                          <Input
                            value={color}
                            onChange={(e) => updateColor(idx, e.target.value)}
                            placeholder="#3B82F6"
                            className={`font-mono ${valid ? "" : "border-destructive focus-visible:ring-destructive"}`}
                          />
                          <button
                            onClick={() => removeColor(idx)}
                            disabled={form.colors.length <= 2}
                            className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-muted-foreground shrink-0"
                            title={form.colors.length <= 2 ? "Minimum 2 colors" : "Remove color"}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-display font-semibold text-primary-foreground transition-all hover:opacity-90"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Save className="w-4 h-4" />
                  {editingId ? "Save changes" : "Create palette"}
                </button>
                <button
                  onClick={() => setView("list")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              </div>
            </div>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AdminPanel;
