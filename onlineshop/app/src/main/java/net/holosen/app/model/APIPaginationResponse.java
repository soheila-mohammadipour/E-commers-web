package net.holosen.app.model;

import lombok.*;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class APIPaginationResponse<T> extends APIResponse<T> {
    private Long totalCount = 0L;
    private Integer totalPages = 0;
}
