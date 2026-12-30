package com.entreprise.gestion.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "expenses")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Expense {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDate date;
    private String category; // loyer, transport, douane, fournitures, salaires...
    private String description;
    @Column(precision = 19, scale = 3)
    private BigDecimal amount = BigDecimal.ZERO;
    private String paymentMethod;
    private String reference;
}
