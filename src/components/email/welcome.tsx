import { Section, Text, Button } from "@react-email/components";
import type * as React from "react";
import { BaseLayout } from "./base-layout";

interface WelcomeProps {
  name: string;
  profileUrl: string;
}

export function Welcome({ name, profileUrl }: WelcomeProps) {
  return (
    <BaseLayout preview={`Welkom bij ik ben muzikant, ${name}!`}>
      <Section style={content}>
        <Text style={heading}>Welkom, {name}!</Text>
        <Text style={paragraph}>
          Je account is aangemaakt. Je maakt nu deel uit van de muzikanten
          community van Nederland en België.
        </Text>
        <Text style={paragraph}>
          <strong>Wat kun je nu doen?</strong>
        </Text>
        <Text style={listItem}>🎸 Vul je profiel aan met instrumenten en genres</Text>
        <Text style={listItem}>🔍 Zoek muzikanten in jouw regio</Text>
        <Text style={listItem}>📢 Plaats een oproep als je iemand zoekt</Text>
        <Text style={listItem}>✉️ Stuur een bericht naar interessante profielen</Text>
        <Button style={button} href={profileUrl}>
          Ga naar je profiel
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

const listItem: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "28px",
  color: "#525f7f",
  margin: 0,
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

export default Welcome;
