import { Section, Text, Button } from "@react-email/components";
import type * as React from "react";
import { BaseLayout } from "./base-layout";

interface VerifyEmailProps {
  name: string;
  verifyUrl: string;
}

export function VerifyEmail({ name, verifyUrl }: VerifyEmailProps) {
  return (
    <BaseLayout preview="Bevestig je e-mailadres — ik ben muzikant">
      <Section style={content}>
        <Text style={heading}>Bevestig je e-mailadres</Text>
        <Text style={paragraph}>
          Hoi {name}, welkom bij ik ben muzikant! Klik op de knop hieronder om
          je e-mailadres te bevestigen en je account te activeren.
        </Text>
        <Button style={button} href={verifyUrl}>
          E-mailadres bevestigen
        </Button>
        <Text style={smallText}>
          Deze link is 24 uur geldig. Heb je geen account aangemaakt? Dan kun je
          deze e-mail veilig negeren.
        </Text>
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

const smallText: React.CSSProperties = {
  fontSize: "12px",
  lineHeight: "20px",
  color: "#8898aa",
  marginTop: "24px",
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

export default VerifyEmail;
