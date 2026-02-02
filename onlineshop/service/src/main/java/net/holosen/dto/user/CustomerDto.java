package net.holosen.dto.user;

import jakarta.persistence.Column;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CustomerDto {
    private Long id;
    private String firstname;
    private String lastname;
    private String tel;
    private String address;
    private String postalCode;
}
