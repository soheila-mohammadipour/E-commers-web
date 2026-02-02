package net.holosen.dto.user;

import lombok.*;
import net.holosen.enums.PaymentGateway;

import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateProfileDto {
    private Long id;
    private String firstname;
    private String lastname;
    private String email;
    private String mobile;
    private String tel;
    private String address;
    private String postalCode;
}
