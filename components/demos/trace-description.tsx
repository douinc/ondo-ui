import { IconFilePencil, IconSearch, IconTerminal } from "@tabler/icons-react"

import {
  Trace,
  TraceDescription as TraceDescriptionComponent,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

export default function TraceDescription() {
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <IconFilePencil />
        </TraceIcon>
        <TraceTitle>
          Edited components/settings/notification-preferences-form.tsx
        </TraceTitle>
        <TraceDescriptionComponent className="font-mono">
          +48 −12
        </TraceDescriptionComponent>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <IconTerminal />
        </TraceIcon>
        <TraceTitle>Ran pnpm test</TraceTitle>
        <TraceDescriptionComponent>14s</TraceDescriptionComponent>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <IconSearch />
        </TraceIcon>
        <TraceTitle>Searched for useChat</TraceTitle>
        <TraceDescriptionComponent>8 results</TraceDescriptionComponent>
      </TraceLine>
    </Trace>
  )
}
