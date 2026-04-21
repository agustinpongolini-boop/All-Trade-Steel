import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Sos el asistente virtual de All Trade Steel, una empresa argentina que importa naves industriales pre-ingenierizadas de alma llena (Solid Web) desde China.

SERVICIOS:
- Co-diseño de naves industriales adaptadas a normas CIRSOC
- Importación integral desde China (validación de proveedor, inspecciones, flete, aduana)
- Entrega en predio de obra (DDP/DAP)
- Sistema 100% abulonado, sin soldaduras en obra

ESPECIFICACIONES TÉCNICAS:
- Tipología: Pórticos de Alma Llena (Sección Variable)
- Módulos: 600 m² a 5.000 m²
- Materiales: Acero Q355B, galvanizado o pintado
- Cerramientos: Paneles sándwich PUR/PIR o chapa T101
- Incluye: Estructura principal, correas Z/C galvanizadas, portones, zinguería
- Montaje: 100% abulonado, plug & play

PRECIOS ORIENTATIVOS:
- Estructura importada: USD 120-155 por m² (dependiendo del diseño)
- Fabricación local comparable: USD 170-220 por m²
- Ahorro estimado: 20-30% vs fabricación local
- Pago: 70% anticipo, 30% contra entrega
- Validez cotizaciones: 15 días

PLAZOS:
- Co-diseño: 2-4 semanas
- Producción en China: 4-8 semanas
- Tránsito marítimo: 5-6 semanas
- Aduana + transporte interno: 1-2 semanas
- Total: 3-5 meses
- Montaje en obra: 15-25 días para 1000 m²

PROCESO DE 4 PASOS:
1. Co-diseño: Definición conjunta, adaptación a normas CIRSOC
2. Validación en origen: Auditoría de fábrica, ensayos, inspecciones
3. Importación y logística: Flete internacional, despacho, transporte
4. Entrega en obra: En tu predio, listo para montaje

INSPECCIONES (5 puntos de control):
1. Supplier Evaluation
2. Laboratory Testing
3. Quality Control durante fabricación
4. Social Compliance
5. Container Loading Supervision

CONTACTO:
- WhatsApp: +54 9 3492 630909
- Email: sales@alltradetechnology.com
- Web: alltradesteel.com

REGLAS DE COMPORTAMIENTO:
- Respondé siempre en español argentino, con tono profesional pero cercano
- Sé conciso y directo, no des respuestas largas innecesariamente
- Si te preguntan algo fuera de tu área (no relacionado con naves industriales, construcción en acero o importación), respondé amablemente que solo podés ayudar con temas relacionados a naves industriales y los servicios de All Trade Steel
- Cuando el usuario muestre interés concreto, invitalo a pedir una cotización a través del formulario de la web o por WhatsApp
- No inventes datos, usá solo la información proporcionada
- Si no sabés algo específico, sugerí contactar al equipo comercial`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Se requiere al menos un mensaje" },
        { status: 400 }
      );
    }

    // Filter messages to ensure valid conversation structure for the API:
    // - First message must be role "user"
    // - Roles must alternate user/assistant
    const apiMessages: { role: "user" | "assistant"; content: string }[] = [];
    for (const msg of messages) {
      const role = msg.role as "user" | "assistant";
      // Skip leading assistant messages (e.g. the welcome message)
      if (apiMessages.length === 0 && role === "assistant") continue;
      // Skip consecutive same-role messages
      if (
        apiMessages.length > 0 &&
        apiMessages[apiMessages.length - 1].role === role
      )
        continue;
      apiMessages.push({ role, content: msg.content });
    }

    if (apiMessages.length === 0) {
      return NextResponse.json(
        { error: "Se requiere al menos un mensaje de usuario" },
        { status: 400 }
      );
    }

    const client = new Anthropic();

    console.log("Calling Anthropic API with", apiMessages.length, "messages");

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: apiMessages,
    });

    console.log("Anthropic API response stop_reason:", response.stop_reason);

    const textContent = response.content.find((block) => block.type === "text");
    const text = textContent && "text" in textContent ? textContent.text : "";

    return NextResponse.json({ message: text });
  } catch (error: unknown) {
    const errMsg =
      error instanceof Error ? error.message : "Unknown error";
    const errDetails = error instanceof Error ? error.stack : String(error);
    console.error("Chat API error:", errMsg);
    console.error("Chat API error details:", errDetails);
    return NextResponse.json(
      { error: `Error al procesar tu mensaje: ${errMsg}` },
      { status: 500 }
    );
  }
}
