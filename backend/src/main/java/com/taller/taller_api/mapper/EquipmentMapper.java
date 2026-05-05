package com.taller.taller_api.mapper;

import com.taller.taller_api.dto.EquipmentDTO;
import com.taller.taller_api.model.Equipment;
import org.springframework.stereotype.Component;

@Component
public class EquipmentMapper {
    public EquipmentDTO toDTO(Equipment equipment) {
        if (equipment == null) return null;
        return new EquipmentDTO(
                equipment.getId(),
                equipment.getType(),
                equipment.getBrand(),
                equipment.getModel()
        );
    }

    public Equipment toEntity(EquipmentDTO dto) {
        if (dto == null) return null;
        Equipment equipment = new Equipment();
        equipment.setId(dto.getId());
        equipment.setType(dto.getType());
        equipment.setBrand(dto.getBrand());
        equipment.setModel(dto.getModel());
        return equipment;
    }
}