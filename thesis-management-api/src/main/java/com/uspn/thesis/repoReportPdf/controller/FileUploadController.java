package com.uspn.thesis.repoReportPdf.controller;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@RestController
@RequestMapping("/api/files")
public class FileUploadController {

    private final String UPLOAD_DIR = "uploads/reports/";

    @PostMapping("/upload-image")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {

        try {

            Files.createDirectories(Paths.get(UPLOAD_DIR));

            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();

            Path filepath = Paths.get(UPLOAD_DIR, filename);

            Files.write(filepath, file.getBytes());

            return ResponseEntity.ok("/uploads/reports/" + filename);

        } catch (Exception e) {

            return ResponseEntity.badRequest().body("Upload failed");

        }
    }
}