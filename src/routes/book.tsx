import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { useState } from "react";
import { CalendarIcon, Check, MapPin, Phone, Languages, Mail, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Consultation — Silhouettes by Simii" },
      { name: "description", content: "Book a free in-store consultation at our Brampton atelier. Custom South Asian fashion, made to measure." },
      { property: "og:title", content: "Book a Consultation — Silhouettes by Simii" },
      { property: "og:description", content: "Free in-store appointments. English · Hindi · Punjabi." },
      { property: "og:url", content: "/book" },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: BookPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please share your full name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  email: z.string().trim().email("Enter a valid email").max(120),
  language: z.enum(["English", "Hindi", "Punjabi"]),
  garment: z.enum(["Sherwani", "Lehenga", "Suit & Tuxedo", "Kurta-Pajama", "Women's Wedding Wear", "Other"]),
  occasion: z.enum(["Wedding", "Engagement", "Eid", "Diwali", "Party", "Other"]),
  date: z.date({ message: "Pick a preferred date" }),
  time: z.enum(["Morning (10am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 7pm)"]),
  message: z.string().trim().max(800).optional(),
});

type FormValues = z.infer<typeof schema>;

function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { language: "English", garment: "Sherwani", occasion: "Wedding", time: "Afternoon (12pm – 4pm)" },
  });

  const onSubmit = (values: FormValues) => {
    console.log("Consultation request:", values);
    toast.success("Consultation request sent", {
      description: "We'll be in touch within 24 hours.",
    });
    setSubmitted(true);
    form.reset();
  };

  return (
    <section className="bg-ivory pt-32 lg:pt-40 pb-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left */}
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Begin Your Journey</p>
          <h1 className="mt-4 font-display italic text-5xl lg:text-7xl text-espresso leading-[1.05]">
            Book a Consultation
          </h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            One conversation is all it takes. Tell us your story and we'll start crafting the piece you've been imagining.
          </p>

          <ul className="mt-10 space-y-4">
            {[
              "Consultation is always complimentary",
              "In-store at our Brampton atelier",
              "Personalized fabric & design guidance",
              "Custom measurements taken on-site",
              "Spoken languages: English, Hindi, Punjabi",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3 text-espresso">
                <Check className="size-4 mt-1 text-gold shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 space-y-4 text-sm">
            <a href="https://maps.google.com/?q=2700+North+Park+Drive+Unit+18+Brampton+ON" target="_blank" rel="noreferrer" className="flex items-start gap-3 text-espresso hover:text-gold transition-colors">
              <MapPin className="size-4 mt-1 text-gold" />
              <span>2700 North Park Drive, Unit 18<br />Brampton, ON</span>
            </a>
            <a href="tel:+14163993168" className="flex items-center gap-3 text-espresso hover:text-gold transition-colors">
              <Phone className="size-4 text-gold" /> +1 416-399-3168
            </a>
            <a href="mailto:silhouettesbysimii@gmail.com" className="flex items-center gap-3 text-espresso hover:text-gold transition-colors">
              <Mail className="size-4 text-gold" /> silhouettesbysimii@gmail.com
            </a>
            <p className="flex items-center gap-3 text-espresso">
              <Languages className="size-4 text-gold" /> English · Hindi · Punjabi
            </p>
          </div>
        </Reveal>

        {/* Right form */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="bg-card border border-border p-6 sm:p-10 lg:p-12">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" error={form.formState.errors.name?.message}>
                  <Input {...form.register("name")} placeholder="Your full name" />
                </Field>
                <Field label="Phone Number" error={form.formState.errors.phone?.message}>
                  <Input {...form.register("phone")} placeholder="+1 ___ ___ ____" inputMode="tel" />
                </Field>
              </div>

              <Field label="Email Address" error={form.formState.errors.email?.message}>
                <Input {...form.register("email")} type="email" placeholder="you@example.com" />
              </Field>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Preferred Language">
                  <SelectField value={form.watch("language")} onChange={(v) => form.setValue("language", v as FormValues["language"])} options={["English", "Hindi", "Punjabi"]} />
                </Field>
                <Field label="Type of Garment">
                  <SelectField value={form.watch("garment")} onChange={(v) => form.setValue("garment", v as FormValues["garment"])} options={["Sherwani", "Lehenga", "Suit & Tuxedo", "Kurta-Pajama", "Women's Wedding Wear", "Other"]} />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Occasion">
                  <SelectField value={form.watch("occasion")} onChange={(v) => form.setValue("occasion", v as FormValues["occasion"])} options={["Wedding", "Engagement", "Eid", "Diwali", "Party", "Other"]} />
                </Field>
                <Field label="Preferred Time">
                  <SelectField value={form.watch("time")} onChange={(v) => form.setValue("time", v as FormValues["time"])} options={["Morning (10am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 7pm)"]} />
                </Field>
              </div>

              <Field label="Preferred Date" error={form.formState.errors.date?.message}>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal h-11 rounded-none border-input",
                        !form.watch("date") && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 size-4" />
                      {form.watch("date") ? format(form.watch("date"), "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={form.watch("date")}
                      onSelect={(d) => d && form.setValue("date", d, { shouldValidate: true })}
                      disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </Field>

              <Field label="Message / Special Requests">
                <Textarea {...form.register("message")} rows={4} placeholder="Tell us about your vision, fabric preferences, or any details we should know…" className="rounded-none" />
              </Field>

              <button
                type="submit"
                className="btn-gold w-full justify-center"
                disabled={form.formState.isSubmitting}
              >
                {submitted ? "Sent — We'll be in touch" : "Request My Consultation"} <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="eyebrow !text-espresso">{label}</Label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SelectField({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-11 rounded-none border-input">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
