"use client";

import { PackageOpen } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Paragraph } from "@/components/ui/typography";
import ShowcaseSection from "./ShowcaseSection";

export default function PatternsShowcase() {
  const [rfqSent, setRfqSent] = useState(false);

  return (
    <ShowcaseSection
      id="patterns"
      title="Tabs, dialogs, loading & empty states"
      description="Interactive Radix primitives and required UI states styled strictly with design tokens."
    >
      {/* Tabs + Modal Trigger */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <Tabs defaultValue="b2b" className="w-full max-w-xl">
          <TabsList aria-label="Buying mode">
            <TabsTrigger value="b2b">B2B Wholesale</TabsTrigger>
            <TabsTrigger value="b2c">B2C Retail</TabsTrigger>
            <TabsTrigger value="shipping">Shipping &amp; MOQ</TabsTrigger>
          </TabsList>
          <TabsContent
            value="b2b"
            className="rounded-control border border-border bg-surface-muted p-4 text-sm text-foreground"
          >
            Tiered MOQ pricing, trade assurance, and direct supplier quotes.
          </TabsContent>
          <TabsContent
            value="b2c"
            className="rounded-control border border-border bg-surface-muted p-4 text-sm text-foreground"
          >
            Single-unit checkout with instant shipping calculation and returns.
          </TabsContent>
          <TabsContent
            value="shipping"
            className="rounded-control border border-border bg-surface-muted p-4 text-sm text-foreground"
          >
            Estimated dispatch in 3–5 business days for verified ready-to-ship SKUs.
          </TabsContent>
        </Tabs>

        <Dialog onOpenChange={() => setRfqSent(false)}>
          <DialogTrigger asChild>
            <Button variant="secondary">Open RFQ modal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Request wholesale quote</DialogTitle>
              <DialogDescription>
                Uses z-overlay backdrop, z-modal, and shadow-overlay tokens.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="rfq-qty">Target quantity</Label>
                <Input id="rfq-qty" type="number" min={10} defaultValue={100} />
              </div>
              {rfqSent && (
                <Paragraph size="xs" tone="primary" strong>
                  Quote draft prepared for supplier review.
                </Paragraph>
              )}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={() => setRfqSent(true)}>Submit quote</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Loading & Empty States */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="space-y-3 p-4">
            <Paragraph size="xs" tone="muted" strong>
              Loading skeleton state
            </Paragraph>
            <div className="h-28 animate-pulse rounded-xs bg-muted" />
            <div className="h-4 w-3/4 animate-pulse rounded-control bg-muted" />
            <div className="h-4 w-1/2 animate-pulse rounded-control bg-muted" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex h-full flex-col items-center justify-center gap-2.5 p-6 text-center">
            <div className="flex size-11 items-center justify-center rounded-control border border-border bg-surface-muted text-muted-foreground">
              <PackageOpen className="size-5" aria-hidden="true" />
            </div>
            <Paragraph strong>
              No saved quotes yet
            </Paragraph>
            <Paragraph size="xs" tone="muted" className="max-w-xs">
              Empty states explain what is missing and offer one clear next action.
            </Paragraph>
            <Button size="sm" variant="secondary">
              Browse products
            </Button>
          </CardContent>
        </Card>
      </div>
    </ShowcaseSection>
  );
}
