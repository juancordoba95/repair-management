package com.taller.taller_api.service;

import com.taller.taller_api.dto.RepairDTO;
import com.taller.taller_api.mapper.RepairMapper;
import com.taller.taller_api.model.Repair;
import com.taller.taller_api.repository.RepairRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class RepairService {

    private final RepairRepository repository;
    private final RepairMapper mapper;

    public RepairService(RepairRepository repository, RepairMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<RepairDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    public RepairDTO save(RepairDTO repairDTO) {
        Repair repair = mapper.toEntity(repairDTO);
        Repair saved = repository.save(repair);
        return mapper.toDTO(saved);
    }

    @Transactional(readOnly = true)
    public RepairDTO findById(Long id) {
        return repository.findById(id)
                .map(mapper::toDTO)
                .orElse(null);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    public RepairDTO update(Long id, RepairDTO repairDTO) {
        Repair existingRepair = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reparación no encontrada"));

        // Actualizar TODOS los campos
        existingRepair.setDescription(repairDTO.getDescription());
        existingRepair.setStatus(mapper.toEntity(repairDTO).getStatus());

        Repair updated = repository.save(existingRepair);
        return mapper.toDTO(updated);
    }
}