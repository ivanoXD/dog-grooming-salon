import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, dogName, breed, notes, services, totalPrice, date } = body;

    // 1. Generate an ICS text format for Google Calendar
    // Convert local date string to ICS format
    let icsContent = "";
    if (date) {
      const startDate = new Date(date);
      // Give it an hour duration
      const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);

      const formatICSDate = (d: Date) => {
        return d.toISOString().replace(/-|:|\.\d\d\d/g, "");
      };

      icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Pseci Salon//NONSGML v1.0//EN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@psecisalon.hr`,
        `DTSTAMP:${formatICSDate(new Date())}`,
        `DTSTART:${formatICSDate(startDate)}`,
        `DTEND:${formatICSDate(endDate)}`,
        `SUMMARY:Šišanje psa: ${dogName} (${name})`,
        `DESCRIPTION:Ime: ${name}\\nTelefon: ${phone}\\nEmail: ${email}\\nPasmina: ${breed}\\nNapomene: ${notes}\\n\\nUsluge:\\n${services.join(", ")}\\n\\nUkupno: ${totalPrice}€`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
    }

    // 2. Configure Nodemailer Transporter
    // This looks for EMAIL_USER and EMAIL_PASS in your .env.local file
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS, 
      },
    });

    const isConfigured = !!process.env.EMAIL_USER && !!process.env.EMAIL_PASS;

    const mailOptions = {
        from: `Pseći Salon <${process.env.EMAIL_USER || 'info@psecisalon.hr'}>`,
        to: email, // Sending copy to user
        bcc: process.env.EMAIL_USER, // Bcc to the salon owner
        subject: `Potvrda rezervacije: ${dogName}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Zahvaljujemo na rezervaciji!</h2>
            <p>Poštovani/a ${name},</p>
            <p>Vaš zahtjev za termin je primljen. Detalji su u nastavku:</p>
            <div style="background: #f5f3ef; padding: 20px; border-radius: 10px;">
              <p><strong>Pas:</strong> ${dogName} ${breed ? `(${breed})` : ''}</p>
              <p><strong>Usluge:</strong> ${services.join(", ")}</p>
              <p><strong>Okvirni iznos:</strong> ${totalPrice}€</p>
              ${date ? `<p><strong>Datum:</strong> ${new Date(date).toLocaleString('hr-HR')}</p>` : ''}
              ${notes ? `<p><strong>Napomene:</strong> ${notes}</p>` : ''}
            </div>
            <p>Ovaj email sadrži i Calendar pozivnicu kako biste lako spremili termin.</p>
            <p>Radujemo se vašem dolasku!</p>
          </div>
        `,
        // Attach the .ics file so it gets added to Google Calendar
        attachments: icsContent ? [
            {
                filename: 'termin.ics',
                content: icsContent,
                contentType: 'text/calendar; method=REQUEST'
            }
        ] : []
    };

    if (isConfigured) {
        // ACTUALLY SEND THE EMAIL
        await transporter.sendMail(mailOptions);
    } else {
        // MOCK SUCCESS FOR DEMO if environment variables aren't set
        console.warn("Email configuration missing. Simulated email sent with attachment:");
        console.warn(mailOptions);
    }

    return NextResponse.json({ success: true, message: "Email sent." });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
