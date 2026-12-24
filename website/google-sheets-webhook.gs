/**
 * Google Apps Script — Free Enquiry Storage (Google Sheets) + Branded HTML Email
 *
 * Setup (3 minutes, ₹0 cost):
 * 1. Create a new Google Sheet (e.g., "Taktrix Systems Enquiries").
 * 2. Click Extensions -> Apps Script, and paste this entire file.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and paste it into `googleSheetWebhook` in
 *    `website/src/components/enquiry-form.js`.
 */

const NOTIFY_EMAIL = 'rahulshinde23390@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Add header row automatically if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp (IST)',
        'Name',
        'Company Name',
        'Email',
        'Phone / WhatsApp',
        'Industry',
        'Required Solution',
        'Estimated Budget',
        'Project Description',
        'Source Page',
        'Lead Status',
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight('bold').setBackground('#0f172a').setFontColor('#ffffff');
    }

    // Store enquiry in Google Sheet
    sheet.appendRow([
      data.submittedAt || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.fullName || '',
      data.companyName || '',
      data.email || '',
      data.phone || '',
      data.businessType || '',
      data.requiredSolution || '',
      data.budget || 'Not specified',
      data.message || '',
      data.sourcePage || '',
      'New',
    ]);

    // Send branded HTML email template
    const htmlBody = `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #081124, #162447); padding: 22px 26px; color: #ffffff;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #60a5fa; font-weight: 700;">Taktrix Systems &bull; New Project Enquiry</div>
          <h2 style="margin: 6px 0 0; font-size: 20px; color: #ffffff;">${escapeHtml(data.companyName || 'New Client')}</h2>
        </div>
        <div style="padding: 24px 26px; background: #ffffff; color: #0f172a;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 160px;"><strong>Customer Name</strong></td><td style="padding: 8px 0;">${escapeHtml(data.fullName)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Company</strong></td><td style="padding: 8px 0;">${escapeHtml(data.companyName)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px 0;">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Industry</strong></td><td style="padding: 8px 0;">${escapeHtml(data.businessType)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Required Solution</strong></td><td style="padding: 8px 0; color: #1d4ed8; font-weight: 600;">${escapeHtml(data.requiredSolution)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;"><strong>Estimated Budget</strong></td><td style="padding: 8px 0;">${escapeHtml(data.budget || 'Not specified')}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 14px 16px; background: #f8fafc; border-left: 4px solid #1d4ed8; border-radius: 6px;">
            <div style="font-size: 12px; font-weight: 700; color: #475569; margin-bottom: 4px;">PROJECT DESCRIPTION</div>
            <div style="font-size: 14px; line-height: 1.55; color: #0f172a;">${escapeHtml(data.message)}</div>
          </div>
          <p style="margin: 18px 0 0; font-size: 12px; color: #64748b;">
            Saved automatically to your Taktrix Enquiries Google Sheet &bull; Reply directly to this email to respond to ${escapeHtml(data.fullName)}.
          </p>
        </div>
      </div>
    `;

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      name: 'Taktrix Systems — Customer Enquiry',
      replyTo: data.email || NOTIFY_EMAIL,
      subject: `Customer Enquiry: ${data.companyName || data.fullName} — ${data.requiredSolution || 'Custom Software'}`,
      htmlBody: htmlBody,
    });

    return ContentService.createTextOutput(JSON.stringify({ status: 'ok' })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.message })).setMimeType(
      ContentService.MimeType.JSON
    );
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
