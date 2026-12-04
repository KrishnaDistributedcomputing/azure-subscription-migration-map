import Image from "next/image";

export function SocialDeskLogo() {
  return <><Image src="/icon.svg" width={36} height={36} loading="eager" unoptimized alt="" aria-hidden="true" className="socialdesk-mark" /><span className="socialdesk-wordmark">socialdesk<span className="socialdesk-wordmark-dot">.</span></span></>;
}
