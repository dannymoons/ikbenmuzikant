import { Section, Text, Button } from "@react-email/components";
import type * as React from "react";
import { BaseLayout } from "./base-layout";

interface ContactMessageProps {
  senderName: string;
  subject: string;
  body: string;
  profileUrl: string;
}

export function ContactMessage({
  senderName,
  subject,
  body,
  profileUrl,
}: ContactMessageProps) {
  return (
    <BaseLayout preview={`Nieuw bericht van ${senderName}: ${subject}`}>
      <Section style={content}>
        <Text style={heading}>Nieuw bericht</Text>
        <Text style={paragraph}>
          <strong>{senderName}</strong> heeft je een bericht gestuurd op ik ben
          muzikant.
        </Text>
        <Section style={messageBox}>
          <Text style={subjectLine}>{subject}</Text>
          <Text style={bodyText}>{body}</Text>
        </Section>
        <Text style={paragraph}>
          Je kunt reageren door het profiel te bekijken en een bericht terug te
          sturen.
        </Text>
        <Button style={button} href={profileUrl}>
          Bekijk profiel
        </Button>
      </Section>
    </BaseLayout>
  );
}

const content: React.CSSProperties = {
  padding: "0 32px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 600,
  color: "#16242b",
  margin: "0 0 16px",
};

const paragraph: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#525f7f",
};

const messageBox: React.CSSProperties = {
  backgroundColor: "#ffffff",
  border: "1px solid #e6ebf1",
  borderRadius: "8px",
  padding: "20px",
  margin: "16px 0",
};

const subjectLine: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  color: "#16242b",
  margin: "0 0 8px",
};

const bodyText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#525f7f",
  margin: 0,
  whiteSpace: "pre-line",
};

const button: React.CSSProperties = {
  backgroundColor: "#fe6f61",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: 600,
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px 24px",
  margin: "24px 0 0",
};

export default ContactMessage;
