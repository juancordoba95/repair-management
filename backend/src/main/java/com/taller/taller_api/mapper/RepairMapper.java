package com.taller.taller_api.mapper;

import com.taller.taller_api.dto.RepairDTO;
import com.taller.taller_api.model.Repair;
import com.taller.taller_api.model.RepairStatus;
import org.springframework.stereotype.Component;

@Component
public class RepairMapper {

    public RepairDTO toDTO(Repair repair) {
        if (repair == null) return null;

        RepairDTO dto = new RepairDTO();
        dto.setId(repair.getId());
        dto.setDescription(repair.getDescription());
        dto.setStatus(repair.getStatus().toString());

        return dto;
    }

    public Repair toEntity(RepairDTO dto) {
        if (dto == null) return null;

        Repair repair = new Repair();
        repair.setId(dto.getId());
        repair.setDescription(dto.getDescription());
        repair.setStatus(RepairStatus.valueOf(dto.getStatus()));

        return repair;
    }
}