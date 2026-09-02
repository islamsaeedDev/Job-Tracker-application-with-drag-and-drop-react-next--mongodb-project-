"use client";
import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Field, FieldGroup } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Plus } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { useState } from "react";
import { jobApplicationServerAction } from "@/app/lib/actions/job-applications-server-action";

interface CreateJobApplicationDialogProps {
  columnId: string;
  boardId: string;
}

const INITIAL_FORM_DATA = {
  company: "",
  position: "",
  location: "",
  notes: "",
  salary: "",
  jobUrl: "",
  tags: "",
  description: "",
};

export default function CreateJobApplicationDialog({
  columnId,
  boardId,
}: CreateJobApplicationDialogProps) {
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  // submit form func
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const result = await jobApplicationServerAction({
        ...formData,
        columnId,
        boardId,
        tags: formData.tags // islam , saeed , ,
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      });

      if (!result.error) {
        setFormData(INITIAL_FORM_DATA);
        setOpen(false);
      } else {
        console.error("faild to create Job", result.error);
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="hover:text-primary transition m-2"
        render={
          <Button variant="outline">
            <Plus />
            Add Job
          </Button>
        }
      />

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Job Application </DialogTitle>
          <DialogDescription>Track a new Job Application</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Field>
                <Label htmlFor="company">Company*</Label>

                <Input
                  id="company"
                  required
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                />
              </Field>

              <Field>
                <Label htmlFor="position">position*</Label>
                <Input
                  id="position"
                  required
                  value={formData.position}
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
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                />
              </Field>
              <Field>
                <Label htmlFor="salary">Salary</Label>

                <Input
                  id="salary"
                  required
                  placeholder="eg. 10k-120k"
                  value={formData.salary}
                  onChange={(e) =>
                    setFormData({ ...formData, salary: e.target.value })
                  }
                />
              </Field>
            </div>
          </FieldGroup>

          <FieldGroup className="mb-4">
            <Field>
              <Label htmlFor="jobUrl">Job Url</Label>

              <Input
                id="jobUrl"
                placeholder="https://...."
                value={formData.jobUrl}
                onChange={(e) =>
                  setFormData({ ...formData, jobUrl: e.target.value })
                }
              />
            </Field>
            <Field>
              <Label htmlFor="tags">Tags (comma-separated)</Label>

              <Input
                id="tags"
                placeholder="React, tailwind, Next"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
                }
              />
            </Field>
          </FieldGroup>

          <FieldGroup className="mbe-4">
            <Field>
              <Label htmlFor="description">Description</Label>

              <Input
                id="description"
                placeholder="Brief Description of the role ..."
                value={formData.description}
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
                placeholder="Brief desciption of the role ..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Add Job</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
