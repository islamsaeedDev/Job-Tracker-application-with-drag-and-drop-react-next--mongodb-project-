"use client";

import { Column, JobAplication } from "@/app/lib/models/models.types";

import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Card } from "@/app/components/ui/card";
import {
  Building2,
  DollarSign,
  Edit2,
  ExternalLink,
  MapPin,
  MoreVertical,
  Trash2,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  deleteJobApplication,
  updateJobApplication,
} from "@/app/lib/actions/job-applications-server-action";
import { Field, FieldGroup } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { useDraggable, useDroppable } from "@dnd-kit/react";
import { Textarea } from "../ui/textarea";
import { useState } from "react";

interface JobApplicationCardProps {
  job: JobAplication;
  columns: Column[];
  isOverlay?: boolean;
  onDelete?: (jobId: string) => void;
}

function JobApplicationCard({
  job,
  columns,
  isOverlay = false,
  onDelete,
}: JobApplicationCardProps) {
  const INITIAL_FORM_DATA = {
    company: job.company,
    position: job.position,
    location: job.location || "",
    notes: job.notes || "",
    salary: job.salary || "",
    jobUrl: job.jobUrl || "",
    tags: job.tags?.join(", ") || "",
    description: job.description || "",
    columnId: job.columnId || "",
  };

  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const { ref: dragRef, isDragging } = useDraggable({
    id: job._id,
    data: {
      type: "job",
      jobId: job._id,
      fromColumnId: job.columnId,
    },
  });

  const { ref: dropRef } = useDroppable({
    id: job._id,
    data: {
      type: "job",
      jobId: job._id,
      columnId: job.columnId,
    },
  });

  const style: React.CSSProperties = {
    opacity: isDragging && !isOverlay ? 0.3 : 1,
    visibility: "visible",
    zIndex: isDragging || isOverlay ? 1000 : undefined,
    width: "100%",
    touchAction: "none",
  };

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await updateJobApplication(job._id, {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      });
      setOpen(false);
    } catch (err) {
      console.error("Failed to edit job application:", err);
    }
  }

  async function handleDelete() {
    try {
      if (onDelete) {
        onDelete(job._id);
      }
      const res = await deleteJobApplication(job._id);
      if (res?.error) {
        console.error("Failed to delete job application:", res.error);
      }
    } catch (err) {
      console.error("Failed to delete job application:", err);
    }
  }

  async function handleMove(newColumnId: string) {
    try {
      await updateJobApplication(job._id, {
        columnId: newColumnId,
      });
    } catch (err) {
      console.error("Failed to move job application:", err);
    }
  }

  return (
    <>
      <Card
        ref={(node) => {
          dragRef(node);
          dropRef(node);
        }}
        style={style}
        className={`flex flex-col relative w-full bg-white border border-gray-200/90 rounded-xl p-3.5 gap-2.5 transition-all duration-200 ${
          isOverlay
            ? "cursor-grabbing shadow-2xl border-cyan-400/80 ring-2 ring-cyan-400/30"
            : "cursor-grab active:cursor-grabbing hover:shadow-md hover:border-gray-300"
        }`}
      >
        {/* Card Header: Position & Actions */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 tracking-tight">
              {job.position}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-600 font-medium">
              <Building2 className="h-3.5 w-3.5 text-cyan-600 shrink-0" />
              <span className="truncate">{job.company}</span>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem
                className="text-xs gap-2 cursor-pointer"
                onClick={() => setOpen(true)}
              >
                <Edit2 className="h-3.5 w-3.5 text-gray-500" /> Edit Details
              </DropdownMenuItem>
              {columns.length > 1 && (
                <>
                  {columns
                    .filter((c) => c._id !== job.columnId)
                    .map((column) => (
                      <DropdownMenuItem
                        key={column._id}
                        className="text-xs cursor-pointer text-gray-700"
                        onClick={() => handleMove(column._id)}
                      >
                        Move to {column.name}
                      </DropdownMenuItem>
                    ))}
                </>
              )}
              <DropdownMenuItem
                className="text-xs gap-2 text-destructive cursor-pointer"
                onClick={() => handleDelete()}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete Job
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Card Description */}
        {job.description && (
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {job.description}
          </p>
        )}

        {/* Meta Info: Location & Salary */}
        {(job.location || job.salary) && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {job.location && (
              <div className="flex items-center gap-1 text-[11px] font-medium text-gray-600 bg-gray-100/80 px-2 py-0.5 rounded-md">
                <MapPin className="h-3 w-3 text-cyan-600 shrink-0" />
                <span className="truncate max-w-[120px]">{job.location}</span>
              </div>
            )}
            {job.salary && (
              <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                <DollarSign className="h-3 w-3 text-emerald-600 shrink-0" />
                <span>{job.salary}</span>
              </div>
            )}
          </div>
        )}

        {/* Tags & Job URL Footer */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-1 border-t border-gray-100">
          <div className="flex flex-wrap gap-1 max-w-[80%]">
            {job.tags && job.tags.length > 0 ? (
              job.tags.map((tag, key) => (
                <span
                  key={key}
                  className="text-[10px] font-medium text-cyan-700 bg-cyan-50 border border-cyan-200/50 px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))
            ) : (
              <span className="text-[11px] text-gray-400 italic">No tags</span>
            )}
          </div>

          {job.jobUrl && (
            <a
              target="_blank"
              rel="noreferrer"
              href={job.jobUrl}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center h-6 w-6 rounded-md text-gray-400 hover:text-cyan-600 hover:bg-cyan-50 transition-colors shrink-0"
              title="Open Job Posting"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit Job Application</DialogTitle>
            <DialogDescription>
              Update position, salary, location, or notes.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleUpdate}>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <Field>
                  <Label htmlFor="company">Company*</Label>
                  <Input
                    id="company"
                    required
                    value={formData?.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                  />
                </Field>

                <Field>
                  <Label htmlFor="position">Position*</Label>
                  <Input
                    id="position"
                    required
                    value={formData?.position}
                    onChange={(e) =>
                      setFormData({ ...formData, position: e.target.value })
                    }
                  />
                </Field>
              </div>
            </FieldGroup>

            <FieldGroup>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <Field>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g. Remote / New York"
                    value={formData?.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </Field>
                <Field>
                  <Label htmlFor="salary">Salary</Label>
                  <Input
                    id="salary"
                    placeholder="e.g. $100k - $120k"
                    value={formData?.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                  />
                </Field>
              </div>
            </FieldGroup>

            <FieldGroup className="mb-4">
              <Field>
                <Label htmlFor="jobUrl">Job URL</Label>
                <Input
                  id="jobUrl"
                  placeholder="https://..."
                  value={formData?.jobUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, jobUrl: e.target.value })
                  }
                />
              </Field>
              <Field>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  placeholder="React, Tailwind, Remote"
                  value={formData?.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                />
              </Field>
            </FieldGroup>

            <FieldGroup className="mb-4">
              <Field>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  placeholder="Brief description of the role..."
                  value={formData?.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </Field>
              <Field>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  rows={4}
                  placeholder="Interview notes, contact details, etc..."
                  value={formData?.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </Field>
            </FieldGroup>

            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium"
                type="submit"
              >
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default JobApplicationCard;
