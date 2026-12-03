import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label, Legend } from "@/components/ui/label";
import { Radio } from "@/components/ui/radio";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Paragraph } from "@/components/ui/typography";
import ShowcaseSection from "./ShowcaseSection";

export default function FormShowcase() {
  return (
    <ShowcaseSection
      id="forms"
      title="Forms and controls"
      description="44px accessible controls with validation states styled via tokens."
    >
      <form action="#" className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="full-name">Full name</Label>
          <Input id="full-name" name="name" placeholder="Your name" />
          <Paragraph size="xs" tone="muted">Helper text.</Paragraph>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email-error">Work email (error example)</Label>
          <Input
            id="email-error"
            name="email"
            type="email"
            defaultValue="invalid-email"
            aria-invalid={true}
            aria-describedby="email-error-msg"
          />
          <Paragraph size="xs" tone="accent" id="email-error-msg">
            Enter a valid business email address.
          </Paragraph>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="quantity">Quantity</Label>
          <Input
            id="quantity"
            name="quantity"
            type="number"
            min={1}
            defaultValue={10}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="category">Category</Label>
          <Select id="category" name="category" defaultValue="apparel">
            <option value="apparel">Apparel</option>
            <option value="electronics">Electronics</option>
            <option value="home">Home &amp; Garden</option>
            <option value="other" disabled>
              Coming soon
            </option>
          </Select>
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell the supplier what you need"
          />
        </div>

        <fieldset className="space-y-2">
          <Legend>
            Contact preference
          </Legend>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Radio id="contact-email" name="contact" defaultChecked />
            <Label htmlFor="contact-email">Email</Label>
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Radio id="contact-phone" name="contact" />
            <Label htmlFor="contact-phone">Phone</Label>
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <Legend>Options</Legend>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Checkbox id="sample" name="sample" defaultChecked />
            <Label htmlFor="sample">Request a sample</Label>
          </div>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Checkbox id="custom" name="custom" />
            <Label htmlFor="custom">Custom logo</Label>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox id="disabled" disabled />
            <Label htmlFor="disabled">Unavailable option</Label>
          </div>
        </fieldset>

        <div className="space-y-1.5">
          <Label htmlFor="disabled-input">Disabled input</Label>
          <Input id="disabled-input" value="Not editable" disabled readOnly />
        </div>

        <div className="flex flex-wrap items-end gap-3 sm:col-span-2">
          <Button type="button">Save changes</Button>
          <Button type="button" variant="secondary">
            Cancel
          </Button>
        </div>
      </form>
    </ShowcaseSection>
  );
}
