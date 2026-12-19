import type { ReactNode } from "react";
import { MessageProvider } from "@/components/admin/MessageActions";

export default function MessagesLayout({ children }: { children: ReactNode }) {
  return <MessageProvider>{children}</MessageProvider>;
}
