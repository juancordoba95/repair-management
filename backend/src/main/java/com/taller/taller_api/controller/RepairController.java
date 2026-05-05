package com.taller.taller_api.controller;

import com.taller.taller_api.dto.RepairDTO;
import com.taller.taller_api.service.RepairService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/repairs")
public class RepairController {

    private final RepairService service;

    public RepairController(RepairService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<RepairDTO>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RepairDTO> getById(@PathVariable Long id) {
        RepairDTO repair = service.findById(id);
        return repair != null ? ResponseEntity.ok(repair) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<RepairDTO> create(@RequestBody RepairDTO repairDTO) {
        RepairDTO saved = service.save(repairDTO);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RepairDTO> update(@PathVariable Long id, @RequestBody RepairDTO repairDTO) {
        try {
            RepairDTO updated = service.update(id, repairDTO);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}