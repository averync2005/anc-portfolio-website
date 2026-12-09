/**
 * Button with style variants
 * - Every child gets pointer-events-none (keeps the elastic cursor's hover target on the button itself)
 * - asChild renders the styles onto the child element instead of a <button>
 */




// ---------------------------------
// Imports
// ---------------------------------

// React
import { Children, cloneElement, forwardRef, isValidElement, type ButtonHTMLAttributes, type ReactNode } from "react";

// Styling
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";




// ---------------------------------
// Variants
// ---------------------------------

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input bg-background",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);




// ---------------------------------
// addClassNameRecursively
// ---------------------------------

/**
 * Appends a class to every React element in a tree (text and other non-elements pass through)
 */
function addClassNameRecursively(children: ReactNode, className: string): ReactNode {
  function addToChild(child: ReactNode) {
    if (!isValidElement(child)) {
      return child;
    }

    const childProps = child.props as { className?: string; children?: ReactNode };
    const existingClassName = childProps.className ?? "";  // ?? uses "" when the child has no className

    return cloneElement(child, {
      className: `${existingClassName} ${className}`.trim(),
      children: addClassNameRecursively(childProps.children, className)
    } as Record<string, unknown>);
  }

  return Children.map(children, addToChild);  // React's helper for running a function on every child
}




// ---------------------------------
// Button
// ---------------------------------

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean;
  children?: ReactNode;
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ className, variant, size, asChild = false, children, ...otherProps }, ref) {
    let Element: typeof Slot | "button" = "button";
    if (asChild) {
      Element = Slot;
    }

    return (
      <Element
        className={cn(buttonVariants({ variant, size, className }), "cursor-can-hover")}  // cursor-can-hover makes the elastic cursor snap to it
        ref={ref}
        {...otherProps}
      >
        {addClassNameRecursively(children, "pointer-events-none")}
      </Element>
    );
  }
);




// ---------------------------------
// Export
// ---------------------------------

export { Button };