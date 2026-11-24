import { Icon, type IconName } from "./icons";

const box = { sm: "size-11", md: "size-12", lg: "size-14" };
const glyph = { sm: "size-5", md: "size-6", lg: "size-7" };

/** Round badge holding an icon: solid red, or soft red on blush. */
export function IconBadge({
  icon,
  size = "sm",
  tone = "solid",
}: {
  icon: IconName;
  size?: keyof typeof box;
  tone?: "solid" | "soft";
}) {
  return (
    <span
      className={`flex ${box[size]} shrink-0 items-center justify-center rounded-full ${
        tone === "solid" ? "bg-chilli-600 text-white" : "bg-chilli-50 text-chilli-600"
      }`}
    >
      <Icon name={icon} className={glyph[size]} />
    </span>
  );
}
