import { Section, Text, Button } from "@react-email/components";
import type * as React from "react";
import { BaseLayout } from "./base-layout";

interface NewFollowerProps {
  followerName: string;
  profileUrl: string;
}

export function NewFollower({ followerName, profileUrl }: NewFollowerProps) {
  return (
    <BaseLayout preview={`${followerName} volgt je nu op ik ben muzikant`}>
      <Section style={content}>
        <Text style={heading}>Nieuwe volger</Text>
        <Text style={paragraph}>
          <strong>{followerName}</strong> volgt je nu op ik ben muzikant. Bekijk
          hun profiel om te zien of jullie een match zijn.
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

export default NewFollower;
