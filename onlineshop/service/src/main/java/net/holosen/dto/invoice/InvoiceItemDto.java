package net.holosen.dto.invoice;

import jakarta.persistence.ManyToOne;
import lombok.*;
import net.holosen.dataaccess.entity.order.Invoice;
import net.holosen.dataaccess.entity.product.Color;
import net.holosen.dataaccess.entity.product.Product;
import net.holosen.dataaccess.entity.product.Size;
import net.holosen.dto.product.ColorDto;
import net.holosen.dto.product.ProductDto;
import net.holosen.dto.product.SizeDto;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InvoiceItemDto {
    private Long id;
    private ProductDto product;
    private SizeDto size;
    private ColorDto color;
    private Integer quantity;
    private Long price;
}
