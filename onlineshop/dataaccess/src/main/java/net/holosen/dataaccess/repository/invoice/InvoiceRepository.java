package net.holosen.dataaccess.repository.invoice;

import net.holosen.dataaccess.entity.order.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    List<Invoice> findAllByUser_Id(Long id);

    @Override
    @Query("""
            from Invoice i left join fetch i.user u left join fetch u.customer c left join fetch i.items
            where i.id = :id
                """)
    Optional<Invoice> findById(@Param("id") Long id);
}
