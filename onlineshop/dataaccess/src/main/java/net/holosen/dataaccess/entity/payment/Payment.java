package net.holosen.dataaccess.entity.payment;

import jakarta.persistence.*;
import lombok.*;
import net.holosen.dataaccess.entity.order.InvoiceItem;
import net.holosen.dataaccess.enums.OrderStatus;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    private Boolean enable = true;
}
