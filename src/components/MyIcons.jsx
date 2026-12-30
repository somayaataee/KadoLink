import { LordIcon } from "@lordicon/react";

export default function MyIcons({name,size}) {

  const icons={
    party:'../../public/icons/party.json',
    gift:'../../public/icons/gift.json',
    wiredMail:'../../public/icons/wiredMail.json'
  }
  return (
    <>
    <LordIcon
      src={icons[name]}
      trigger="loop"
      style={{ width:size, height: size,}}/>
      
      </>

  );
}