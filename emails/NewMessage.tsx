import { Body, Html, Link, Text } from "@react-email/components";
import type { ContactInput } from "@/lib/validation";

type Props = Omit<ContactInput, "website" | "renderedAt"> & { id: string };

export function NewMessage(props: Props) {
  return (
    <Html lang="en">
      <Body>
        <Text>Name: {props.name}</Text>
        <Text>Email: {props.email}</Text>
        <Text>Company: {props.company || "—"}</Text>
        <Text>Inquiry type: {props.inquiry_type}</Text>
        <Text>Services: {props.services.join(", ") || "—"}</Text>
        <Text>Language: {props.locale}</Text>
        <Text style={{ whiteSpace: "pre-wrap" }}>{props.message}</Text>
        <Link href={`https://sofmeva.com/admin/messages/${props.id}`}>Open message</Link>
      </Body>
    </Html>
  );
}
