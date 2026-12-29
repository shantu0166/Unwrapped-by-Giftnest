"use client";
import { useEffect, useState } from "react";
import { Button, ButtonLink } from "./ui/Button";

export default function Share({ slug }: { slug: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState("Copy link");
  useEffect(() => setUrl(`${window.location.origin}/g/${slug}`), [slug]);

  const copy = () => navigator.clipboard?.writeText(url).then(() => setCopied("Link copied"), () => setCopied("Select the link and copy it")) ?? setCopied("Select the link and copy it");

  return (
    <div className="mt-8 grid gap-3 text-left">
      <div className="paper-inner relative rounded-[1rem] p-4">
        <span className="stamp stamp-flat absolute -top-3 left-5 bg-bg">your gift link</span>
        <p className="break-all pt-1 font-sans text-sm">{url}</p>
      </div>
      <ButtonLink href={`https://wa.me/?text=${encodeURIComponent(`I wrapped you a little something: ${url}`)}`} target="_blank">Send on WhatsApp</ButtonLink>
      <Button variant="outline" onClick={copy}>{copied}</Button>
      <ButtonLink variant="outline" href={`/g/${slug}`}>Open the gift</ButtonLink>
    </div>
  );
}
