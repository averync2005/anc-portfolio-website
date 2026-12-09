"use client";

/**
 * Contact form (name, email, message) that sends through /api/send
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and Next
import React from "react";
import { useRouter } from "next/navigation";

// Icons and UI
import { ChevronRight, Loader2 } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

// Notifications
import { useToast } from "@/hooks/use-toast";




// ---------------------------------
// Constants
// ---------------------------------

const MESSAGE_MAX_LENGTH = 1200;
const MESSAGE_WARNING_LENGTH = 1100;  // Counter turns red from here




// ---------------------------------
// ContactForm
// ---------------------------------

/**
 * Clears the fields and shows a thank-you toast on success, or an error toast if sending fails
 */
export default function ContactForm() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [isSending, setIsSending] = React.useState(false);

  const { toast } = useToast();
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, message })
      });
      const result = await response.json();
      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Thank you!",
        description: "I'll get back to you as soon as possible.",
        variant: "default",
        className: "top-0 mx-auto flex fixed md:top-4 md:right-4"
      });
      setFullName("");
      setEmail("");
      setMessage("");
      setTimeout(() => router.push("/"), 1000);  // Back to the top after the toast shows
    }
    catch {
      toast({
        title: "Error",
        description: "Something went wrong! Please check the fields.",
        className: "top-0 w-full flex justify-center fixed md:max-w-7xl md:top-4 md:right-4",
        variant: "destructive"
      });
    }

    setIsSending(false);
  }

  const isNearLimit = (message.length >= MESSAGE_WARNING_LENGTH);

  return (
    <form className="w-full mx-auto sm:mt-4" onSubmit={handleSubmit}>
      {/* Name and email */}
      <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">
        <LabelInputContainer>
          <Label htmlFor="fullname">Full name</Label>
          <Input
            id="fullname"
            placeholder="Your Name"
            type="text"
            required
            maxLength={50}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            placeholder="you@example.com"
            type="email"
            required
            maxLength={50}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </LabelInputContainer>
      </div>

      {/* Message and character counter */}
      <div className="grid w-full gap-1.5 mb-4">
        <Label htmlFor="content">Your Message</Label>
        <Textarea
          placeholder="Tell me a bit about what you're working on or what you'd like to talk about. Opportunities, collaborations, and questions are all welcome."
          id="content"
          required
          maxLength={MESSAGE_MAX_LENGTH}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            Your information is only used to get back to you.
          </p>
          {(message.length > 0) && (
            <p className={cn("text-xs tabular-nums", isNearLimit && "text-destructive", !isNearLimit && "text-muted-foreground")}>
              {message.length}/{MESSAGE_MAX_LENGTH}
            </p>
          )}
        </div>
      </div>

      <Button
        disabled={isSending}
        className="bg-gradient-to-br relative group/btn from-black dark:from-zinc-900 dark:to-zinc-900 to-neutral-600 block dark:bg-zinc-800 w-full text-white rounded-md h-10 font-medium shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:shadow-[0px_1px_0px_0px_var(--zinc-800)_inset,0px_-1px_0px_0px_var(--zinc-800)_inset]"
        type="submit"
      >
        {isSending && (
          <div className="flex items-center justify-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            <p>Please wait</p>
          </div>
        )}
        {!isSending && (
          <div className="flex items-center justify-center">
            Send Message <ChevronRight className="w-4 h-4 ml-4" />
          </div>
        )}
        <BottomGradient />
      </Button>
    </form>
  );
}




// ---------------------------------
// LabelInputContainer
// ---------------------------------

// Stacks a label above its input
function LabelInputContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-col space-y-2 w-full", className)}>{children}</div>;
}




// ---------------------------------
// BottomGradient
// ---------------------------------

// Glowing line under the send button on hover
function BottomGradient() {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-brand to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-orange-400 to-transparent" />
    </>
  );
}