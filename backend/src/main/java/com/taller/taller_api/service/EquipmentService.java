package com.taller.taller_api.service;

import com.taller.taller_api.dto.EquipmentDTO;
import com.taller.taller_api.mapper.EquipmentMapper;
import com.taller.taller_api.model.Equipment;
import com.taller.taller_api.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final EquipmentMapper equipmentMapper;

    public EquipmentService(EquipmentRepository equipmentRepository, EquipmentMapper equipmentMapper) {
        this.equipmentRepository = equipmentRepository;
        this.equipmentMapper = equipmentMapper;
    }

    public List<EquipmentDTO> findAll() {
        return equipmentRepository.findAll()
                .stream()
                .map(equipmentMapper::toDTO)
                .collect(Collectors.toList());
    }

    public EquipmentDTO findById(Long id) {
        return equipmentRepository.findById(id)
                .map(equipmentMapper::toDTO)
                .orElse(null);
    }

    public EquipmentDTO save(EquipmentDTO equipmentDTO) {
        Equipment equipment = equipmentMapper.toEntity(equipmentDTO);
        Equipment saved = equipmentRepository.save(equipment);
        return equipmentMapper.toDTO(saved);
    }

    public EquipmentDTO update(Long id, EquipmentDTO equipmentDTO) {
        equipmentDTO.setId(id);
        Equipment equipment = equipmentMapper.toEntity(equipmentDTO);
        Equipment updated = equipmentRepository.save(equipment);
        return equipmentMapper.toDTO(updated);
    }

    public void deleteById(Long id) {
        equipmentRepository.deleteById(id);
    }
}