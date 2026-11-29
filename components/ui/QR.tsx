"use client";

import { QRCodeSVG } from "qrcode.react";

export default function QR({ value, size = 220 }: { value: string; size?: number }) {
  return <QRCodeSVG value={value} size={size} bgColor="#ffffff" fgColor="#020202" level="M" marginSize={2} title="QR code to the International SCOM Directory" />;
}
