import { Section, Text, Button } from "@react-email/components";
import type * as React from "react";
import { BaseLayout } from "./base-layout";

interface PasswordResetProps {
  name: string;
  resetUrl: string;
}

export function PasswordReset({ name, resetUrl }: PasswordResetProps) {
  return (
    <BaseLayout preview="Wachtwoord resetten — ik ben muzikant">
      <Section style={content}>
        <Text style={heading}>Wachtwoord resetten</Text>
        <Text style={paragraph}>
          Hoi {name}, je hebt een verzoek ingediend om je wachtwoord te
          resetten. Klik op de knop hieronder om een nieuw wachtwoord in te
          stellen.
        </Text>
        <Button style={button} href={resetUrl}>
          Nieuw wachtwoord instellen
        </Button>
        <Text style={smallText}>
          Deze link is 1 uur geldig. Heb je dit niet aangevraagd? Dan kun je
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

export default PasswordReset;
