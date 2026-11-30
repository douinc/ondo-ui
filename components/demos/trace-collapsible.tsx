import { IconTerminal } from "@tabler/icons-react"

import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
import {
  TraceCollapsible as TraceCollapsibleComponent,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

export default function TraceCollapsible() {
  return (
    <div className="w-full max-w-sm">
      <TraceCollapsibleComponent>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <IconTerminal />
            </TraceIcon>
            <TraceTitle>Ran node --version</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm">
            <CodeBlockContent wrap className="max-h-64">
              {"$ node --version\nv24.18.0"}
            </CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsibleComponent>
    </div>
  )
}
