import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, empresa, email, telefono, tipoNave, dimensiones, ubicacion, mensaje } = body;

    if (!nombre || !empresa || !email || !ubicacion) {
      return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
    }

    // If Resend API key is configured, send email
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from: "All Trade Steel <noreply@alltradesteel.com>",
        to: ["sales@alltradetechnology.com"],
        subject: `Nueva cotización de nave - ${empresa}`,
        html: `
          <h2>Nueva solicitud de cotización</h2>
          <table style="border-collapse:collapse;width:100%">
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Nombre</td><td style="padding:8px;border:1px solid #ddd">${nombre}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Empresa</td><td style="padding:8px;border:1px solid #ddd">${empresa}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Email</td><td style="padding:8px;border:1px solid #ddd">${email}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Teléfono</td><td style="padding:8px;border:1px solid #ddd">${telefono || "-"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Tipo de nave</td><td style="padding:8px;border:1px solid #ddd">${tipoNave || "-"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Dimensiones</td><td style="padding:8px;border:1px solid #ddd">${dimensiones || "-"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Ubicación</td><td style="padding:8px;border:1px solid #ddd">${ubicacion}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Mensaje</td><td style="padding:8px;border:1px solid #ddd">${mensaje || "-"}</td></tr>
          </table>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Quote API error:", error);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
