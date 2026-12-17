import { RadioCard } from '@/components/RadioCard'
import { dayLabel } from '@/lib/dates'
import { slotDays, windows, type Slot } from '@/lib/order'
import { Section } from './Section'

export const SlotSection = ({ slot, set }: { slot: Slot; set: (s: Slot) => void }) => (
  <Section title="Delivery slot">
    <fieldset>
      <legend className="sr-only">Delivery day</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {slotDays().map((d, day) => (
          <RadioCard
            key={day}
            name="day"
            checked={slot.day === day}
            onChange={() => set({ ...slot, day })}
          >
            {dayLabel(d)}
          </RadioCard>
        ))}
      </div>
    </fieldset>
    <fieldset className="mt-2">
      <legend className="sr-only">Delivery time</legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {windows.map((w, i) => (
          <RadioCard
            key={w}
            name="window"
            checked={slot.window === i}
            onChange={() => set({ ...slot, window: i })}
          >
            {w}
          </RadioCard>
        ))}
      </div>
    </fieldset>
  </Section>
)
