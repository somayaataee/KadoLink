import { LordIcon } from "@lordicon/react";

export default function MyIcons({ name, size = 40 }) {

  const icons = {
    party: "/icons/party.json",
    gift: "/icons/gift.json",
    wiredMail: "/icons/wiredMail.json",
  };

  return (
    <LordIcon
      src={icons[name]}
      trigger="loop"
      style={{
        width: size,
        height: size,
      }}
    />
  );
}
