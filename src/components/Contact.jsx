import React, { useRef } from "react";
import { Button } from "@/components/ui/button.jsx";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Textarea } from "./ui/textarea.jsx";
import emailjs from "@emailjs/browser";
import { Building, Building2Icon, BuildingIcon, MailIcon } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();
    try {
      const toastId = toast.loading("Sending your message...");
      await emailjs.send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        {
          from_name: form.current.elements["form-name"].value,
          reply_to: form.current.elements["form-email"].value,
          subject: form.current.elements["form-subject"].value,
          message: form.current.elements["textarea-message"].value,
          date: new Date().toLocaleDateString(),
        },
        { publicKey: import.meta.env.VITE_PUBLIC_KEY },
      );
      form.current.reset();
      toast.dismiss(toastId);
      toast.success("Message sent successfully!");
    } catch (error) {
      console.error("Failed to send email:", error);
    }
  };
  return (
    <div id="contact" className="border- m-2 grid min-h-screen items-center">
      <div className="border- m-1 grid h-[80vh] w-full gap-2 border-pink-300 md:grid-cols-2">
        <div className="border- col-span-1 m-2 hidden flex-col items-center justify-center rounded-2xl text-blue-100 inset-shadow-sm inset-shadow-blue-200 backdrop-blur-xs md:flex">
          <div className="flex flex-col items-start justify-center md:m-10 md:gap-5">
            <h1 className="text-blue-300 md:text-6xl">Get in touch</h1>
            <p className="md:text-2xl">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your visions. Feel free to reach out
              through the form or my direct contact info.
            </p>
            <div className="flex flex-row items-center justify-center md:gap-5">
              <Building2Icon className="h-8 w-8 stroke-blue-300 md:h-10 md:w-10" />
              <span className="text-center text-slate-400">
                Vijay Nagar, Indore
              </span>
            </div>
            <div className="flex flex-row items-center justify-center md:gap-5">
              <MailIcon className="h-8 w-8 stroke-blue-300 md:h-10 md:w-10" />
              <span className="text-slate-400">
                connect.keshavverma@gmail.com
              </span>
            </div>
          </div>
        </div>
        <div className="border- col-span-1 m-2 flex items-center justify-center rounded-2xl border-yellow-200 inset-shadow-sm inset-shadow-blue-200 backdrop-blur-xs">
          <form
            ref={form}
            onSubmit={sendEmail}
            className="w-full max-w-sm p-5 text-blue-100 md:p-2"
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="form-name">Name</FieldLabel>
                <Input
                  id="form-name"
                  type="text"
                  placeholder="username"
                  autocomplete="off"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="form-email">Email</FieldLabel>
                <Input
                  id="form-email"
                  type="email"
                  placeholder="username@example.com"
                  autocomplete="off"
                  required
                />
                <FieldDescription>
                  We&apos;ll never share your email with anyone.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="form-subject">Subject</FieldLabel>
                <Input
                  id="form-subject"
                  type="text"
                  placeholder="subject"
                  autocomplete="off"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="textarea-message">Message</FieldLabel>
                <FieldDescription>Enter your message below.</FieldDescription>
                <Textarea
                  id="textarea-message"
                  placeholder="Type your message here."
                  autocomplete="off"
                  required
                />
              </Field>
              <Field orientation="horizontal">
                <Button type="submit">Submit</Button>
              </Field>
            </FieldGroup>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
