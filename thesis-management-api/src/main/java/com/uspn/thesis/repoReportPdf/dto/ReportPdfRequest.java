package com.uspn.thesis.repoReportPdf.dto;


public record ReportPdfRequest(
        String title,
        String meetingDate,
        String supervisor,
        String doctoralStudent,
        String thesisTitle,

        String reportHtml
) {}