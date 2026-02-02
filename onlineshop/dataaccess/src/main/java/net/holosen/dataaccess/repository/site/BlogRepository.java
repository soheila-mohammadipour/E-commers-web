package net.holosen.dataaccess.repository.site;

import net.holosen.dataaccess.entity.site.Blog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlogRepository extends JpaRepository<Blog, Long> {

    @Query("""
                    from Blog where status = net.holosen.dataaccess.enums.BlogStatus.Published
                    and publishDate <= current_date
                    order by publishDate desc
            """)
    Page<Blog> findAllPublished(Pageable pageable);

    @Modifying
    @Query(value = """
            update blog set visit_count = (visit_count + 1) where id = :id
            """,nativeQuery = true)
    void increaseViewCount(@Param("id") Long id);
}
