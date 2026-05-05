package com.taller.taller_api.dto;  // ← VERIFICAR QUE ESTE EXACTO

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RepairDTO {  // ← VERIFICAR NOMBRE EXACTO
    private Long id;
    private String description;
    private String status;
}