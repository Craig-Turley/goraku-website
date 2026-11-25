import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"
import remarkBreaks from "remark-breaks"
import { cva } from "class-variance-authority"

import { dedentMarkdown } from "@/lib/markdown"
import { cn } from "@/lib/utils"

const markdownVariants = cva(
  "min-w-0 wrap-anywhere text-muted-foreground [&_:is(h1,h2,h3,h4,h5,h6)]:text-foreground [&_:is(th,td)]:border [&_:is(th,td)]:text-start [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:border-l-2 [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_hr]:border-t [&_img]:h-auto [&_img]:max-w-full [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_pre]:bg-muted [&_pre_code]:p-0 [&_strong]:font-semibold [&_strong]:text-foreground [&_table]:block [&_table]:max-w-full [&_table]:border-collapse [&_table]:overflow-x-auto [&_ul]:list-disc [&_ul]:pl-5",
  {
    variants: {
      variant: {
        default:
          "text-sm leading-loose [&_:is(h1,h2,h3,h4,h5,h6)]:text-lg [&_:is(h1,h2,h3,h4,h5,h6)]:font-medium [&_:is(th,td)]:px-3 [&_:is(th,td)]:py-2 [&_blockquote]:rounded-r-lg [&_blockquote]:border-primary/30 [&_blockquote]:bg-primary-muted [&_blockquote]:px-4 [&_blockquote]:py-3 [&_li+li]:mt-2 [&_pre]:rounded-lg [&_pre]:p-4 [&>*+*]:mt-4",
        compact:
          "text-xs leading-relaxed [&_:is(h1,h2,h3,h4,h5,h6)]:text-sm [&_:is(h1,h2,h3,h4,h5,h6)]:leading-normal [&_:is(h1,h2,h3,h4,h5,h6)]:font-semibold [&_:is(th,td)]:px-2 [&_:is(th,td)]:py-1 [&_blockquote]:pl-3 [&_li+li]:mt-1 [&_pre]:rounded-md [&_pre]:p-2.5 [&>*+*]:mt-2",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

type MarkdownContentProps = {
  children: string
  variant?: "default" | "compact"
  preserveLineBreaks?: boolean
  className?: string
}

export function MarkdownContent({
  children,
  variant = "default",
  preserveLineBreaks = false,
  className,
}: MarkdownContentProps) {
  return (
    <div className={cn(markdownVariants({ variant }), className)}>
      <Markdown
        remarkPlugins={
          preserveLineBreaks ? [remarkGfm, remarkBreaks] : [remarkGfm]
        }
        skipHtml
      >
        {dedentMarkdown(children)}
      </Markdown>
    </div>
  )
}
