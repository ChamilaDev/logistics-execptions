import { AvatarStack } from "@/components/common/AvatarStack"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { people } from "@/data/mock-data"
import { KitRow, KitSection } from "./KitSection"

export function PeopleSection() {
  return (
    <KitSection title="People" note="Text colour picks white or dark for contrast against each person's colour">
      <KitRow label="PersonAvatar (every person + unassigned)">
        {people.map((p) => (
          <PersonAvatar key={p.id} personId={p.id} />
        ))}
        <PersonAvatar personId={null} />
      </KitRow>
      <KitRow label="Sizes">
        <PersonAvatar personId="av" size="sm" />
        <PersonAvatar personId="av" size="md" />
        <PersonAvatar personId="av" size="lg" />
        <PersonAvatar personId={null} size="lg" />
      </KitRow>
      <KitRow label="AvatarStack">
        <AvatarStack personIds={["av", "tw", "lh"]} />
        <AvatarStack personIds={["av", "tw", "lh", "mb", "sa", "km"]} />
        <AvatarStack personIds={["em", "rt", "so", "ns"]} size="sm" max={2} />
      </KitRow>
    </KitSection>
  )
}
