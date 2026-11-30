// Todos os ícones vivem em um sprite SVG (um arquivo, cacheado); a cor segue o texto via currentColor.
export type IconName =
  | "search" | "heart" | "bag" | "bag-add" | "profile-circle" | "people" | "discount" | "gift"
  | "call" | "sms" | "location" | "location-tick" | "chevron-down" | "arrow-left" | "arrow-right"
  | "close" | "menu" | "plus" | "minus" | "trash" | "star" | "whatsapp" | "facebook" | "youtube" | "instagram";

interface IconProps {
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
}

export function Icon({ name, size = 24, width, height, className }: IconProps) {
  return (
    <svg aria-hidden="true" width={width ?? size} height={height ?? size} className={className}>
      <use href={`/assets/icons/sprite.svg#icon-${name}`} />
    </svg>
  );
}
