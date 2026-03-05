package com.uspn.thesis.repoReportPdf.service;

import com.uspn.thesis.repoReportPdf.dto.ReportPdfRequest;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.File;

import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;

@Service
public class ReportPdfService {

    public byte[] generate(ReportPdfRequest req) {

        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            String html = buildHtml(req);

            PdfRendererBuilder builder = new PdfRendererBuilder();

            String baseUrl = new File("src/main/resources/static/")
                    .toURI()
                    .toString();

            builder.withHtmlContent(html, baseUrl);
            builder.toStream(out);
            builder.run();

            return out.toByteArray();

        } catch (Exception e) {

            e.printStackTrace();
            throw new RuntimeException("PDF generation failed", e);
        }
    }

    private String buildHtml(ReportPdfRequest req) {

        String title = escape(req.title());
        String supervisor = escape(req.supervisor());
        String student = escape(req.doctoralStudent());
        String thesis = escape(req.thesisTitle());
        String date = escape(req.meetingDate());

        String report = sanitizeHtml(req.reportHtml());

        return """
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>

<style>

@page {
    size: A4;
    margin: 22mm 18mm;
}

body {
    font-family: Arial, sans-serif;
    font-size: 11pt;
    color: #111;
}

/* HEADER */
.header {
    display: flex;
    align-items: flex-start;
    border-bottom: 2px solid #ddd;
    padding-bottom: 15px;
    margin-bottom: 25px;
}

.logo {
    width: 90px;
}

/* TITLE CENTER */
.title-container {
    flex: 1;
    text-align: center;
}

.title {
    font-size: 20pt;
    font-weight: bold;
    margin: 0;
    margin-bottom: 15px;
}

/* META DATA */
.meta {
    font-size: 11pt;
    color: #444;
    margin-top: 10px;
}

.meta div {
    margin-bottom: 4px;
}

.content {
    margin-top: 15px;
}

p {
    margin: 0 0 8px;
}

ul, ol {
    margin: 0 0 8px 18px;
}

img {
    max-width: 100%%;
    height: auto;
}

table {
    width: 100%%;
    border-collapse: collapse;
}

td, th {
    border: 1px solid #ddd;
    padding: 6px;
}

/* FOOTER */
.footer {
    margin-top: 40px;
    text-align: center;
    font-size: 9pt;
    color: #666;
}

</style>

</head>

<body>

<div class="header">

    <img src="images/lipn.png" class="logo"/>

    <div class="title-container">

        <p class="title">%s</p>

        <div class="meta">
            <div><b>Doctorant :</b> %s</div>
            <div><b>Directeur de thèse :</b> %s</div>
            <div><b>Titre de thèse :</b> %s</div>
            <div><b>Date réunion :</b> %s</div>
        </div>

    </div>

</div>

<div class="content">
    %s
</div>

<div class="footer">
    Université Sorbonne Paris Nord
</div>

</body>
</html>
""".formatted(title, student, supervisor, thesis, date, report);
    }

    private String escape(String s) {

        if (s == null) return "";

        return s.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;");
    }

    private String sanitizeHtml(String html) {

        if (html == null) return "";

    html = html.replace("&nbsp;", "&#160;");
    html = html.replace("&ensp;", "&#8194;");
    html = html.replace("&emsp;", "&#8195;");

    html = html.replaceAll("<img([^>]*)>", "<img$1/>");

    return html;
    }
}