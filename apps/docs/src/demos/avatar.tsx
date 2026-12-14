import { Avatar, AvatarGroup, EntityIcon } from "@tinyui/react";

export function People() {
  return (
    <>
      <Avatar name="Ines Moreau" size="lg" />
      <Avatar name="Tom Okafor" />
      <Avatar name="Priya Nair" size="sm" />
    </>
  );
}

export function Group() {
  return <AvatarGroup max={4} people={["Ines Moreau", "Tom Okafor", "Priya Nair", "Lena Vogt", "Sam Reyes", "Kofi Mensah"].map((name) => ({ name }))} />;
}

export function Stores() {
  return (
    <div className="flex gap-4 type-control text-ink">
      <span className="flex items-center gap-2"><EntityIcon name="Northlane" color="#171717" />Northlane</span>
      <span className="flex items-center gap-2"><EntityIcon name="Petrichor" color="#1f6f6a" />Petrichor</span>
    </div>
  );
}
