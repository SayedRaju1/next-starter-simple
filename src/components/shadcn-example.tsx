"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Package, Edit, Bell } from "lucide-react";

export function ShadcnExample() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleToast = (variant: "default" | "destructive" = "default") => {
    toast({
      title: variant === "destructive" ? "Error occurred" : "Success!",
      description:
        variant === "destructive"
          ? "Something went wrong. Please try again."
          : "Your action was completed successfully.",
      variant,
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="text-primary h-5 w-5" />
          <CardTitle>Shadcn UI Components</CardTitle>
        </div>
        <CardDescription>
          Examples of reusable UI components from Shadcn UI
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Button Examples */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Buttons</h3>
          <div className="flex flex-wrap gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon">
              <Package className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Input Example */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Input</h3>
          <div className="space-y-2">
            <Input type="text" placeholder="Enter your name" />
            <Input type="email" placeholder="Enter your email" />
            <Input type="password" placeholder="Enter your password" />
          </div>
        </div>

        {/* Dialog Example */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Dialog</h3>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Open Dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you&apos;re
                  done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setDialogOpen(false)}>
                  Save changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Toast Examples */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Toast Notifications</h3>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => handleToast("default")}>
              <Bell className="mr-2 h-4 w-4" />
              Show Success Toast
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleToast("destructive")}
            >
              Show Error Toast
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <p className="text-muted-foreground text-sm">
          All components are fully customizable
        </p>
        <Button variant="outline" size="sm">
          Learn More
        </Button>
      </CardFooter>
    </Card>
  );
}
