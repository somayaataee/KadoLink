import { LordIcon } from "@lordicon/react";

export default function MyIcons({ name, size = 60 }) {
  const icons = {
    party: "/icons/party.json",
    gift: "/icons/gift.json",
    wiredMail: "/icons/wiredMail.json",
  };

  return (
    <LordIcon
      key={name}
      src={icons[name]}
      trigger="loop"
      motion="always"
      style={{ width: size, height: size }}
    />
  );
}
