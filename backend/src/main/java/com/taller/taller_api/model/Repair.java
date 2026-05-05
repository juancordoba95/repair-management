package com.taller.taller_api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "repairs")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Repair implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "diagnosis", length = 500)
    private String diagnosis;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 50)
    private RepairStatus status;

    @Column(name = "entry_date")
    private LocalDateTime entryDate;

    @Column(name = "delivery_date")
    private LocalDateTime deliveryDate;

    @Column(name = "cost")
    private BigDecimal cost;

    @Column(name = "estimated_time")
    private Integer estimatedTime;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "equipment_id")
    private Equipment equipment;

    @Column(name = "created_date")
    private LocalDateTime createdDate;

    public BigDecimal calculateCost() {
        return this.cost != null ? this.cost : BigDecimal.ZERO;
    }

    public void updateStatus(RepairStatus newStatus) {
        this.status = newStatus;
    }

    public String generateSummary() {
        return String.format("Reparación #%d - %s | Estado: %s | Costo: $%s",
                id, description, status, cost);
    }
}