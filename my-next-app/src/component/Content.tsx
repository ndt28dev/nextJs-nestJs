"use client";
import { Button } from "@mantine/core";
import { useRouter } from "next/navigation";

export default function Content() {
  const router = useRouter();
  return (
    <div>
      <Button
        className="me-2"
        onClick={() => {
          router.push("/admin");
        }}
      >
        Admin
      </Button>
      <Button
        onClick={() => {
          router.push("/contact");
        }}
      >
        Contact
      </Button>
    </div>
  );
}
