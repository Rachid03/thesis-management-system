package com.uspn.thesis.repoReportPdf.controller;

import com.uspn.thesis.repoReportPdf.dto.ReportPdfRequest;
import com.uspn.thesis.repoReportPdf.service.ReportPdfService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportPdfController {

    private final ReportPdfService reportPdfService;

    @PostMapping(value = "/pdf", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> generatePdf(@RequestBody ReportPdfRequest req) {

        byte[] pdf = reportPdfService.generate(req);

        System.out.println("TITLE: " + req.title());
    System.out.println("DATE: " + req.meetingDate());
    System.out.println("HTML: " + req.reportHtml());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=report.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

  
}