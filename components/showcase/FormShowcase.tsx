import {
  Button,
  Checkbox,
  Input,
  Label,
  Radio,
  Select,
  Textarea,
} from "@/components/ui";
import ShowcaseSection from "./ShowcaseSection";

export default function FormShowcase() {
  return (
    <ShowcaseSection
      id="forms"
      title="Forms and controls"
      description="Native form elements styled with the same tokens as the rest of the site."
    >
      <form action="#" className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="full-name">Full name</Label>
          <Input id="full-name" name="name" placeholder="Your name" />
          <p className="text-xs text-muted-foreground">Helper text.</p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="search">Search</Label>
          <Input id="search" name="search" type="search" placeholder="Products" />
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
          <Label htmlFor="date">Delivery date</Label>
          <Input id="date" name="date" type="date" />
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
          <legend className="text-xs font-medium text-foreground">
            Contact preference
          </legend>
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
          <legend className="text-xs font-medium text-foreground">Options</legend>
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

        <div className="space-y-1.5">
          <Label htmlFor="attachment">Attachment</Label>
          <Input id="attachment" name="attachment" type="file" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product-suggestion">Suggestion</Label>
          <Input id="product-suggestion" name="product" list="products" />
          <datalist id="products">
            <option value="Smart watch" />
            <option value="Hoodie" />
            <option value="Desk lamp" />
          </datalist>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground">Progress and meter</p>
          <progress
            className="h-2 w-full accent-primary"
            value={60}
            max={100}
          >
            60%
          </progress>
          <meter
            className="h-2 w-full accent-primary"
            value={0.7}
            min={0}
            max={1}
            low={0.4}
            high={0.8}
            optimum={0.9}
          >
            70%
          </meter>
          <output className="block text-xs text-muted-foreground">
            Ready to source
          </output>
        </div>

        <div className="sm:col-span-2">
          <Button type="button">Save changes</Button>
        </div>
      </form>
    </ShowcaseSection>
  );
}
