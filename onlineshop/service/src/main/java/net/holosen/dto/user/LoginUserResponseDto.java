package net.holosen.dto.user;

import lombok.*;

import java.util.Set;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LoginUserResponseDto {
    private Long id;
    private String username;
    private String firstname;
    private String lastname;
    private String token;
    private Set<PermissionDto> permissions;

    public String fullName() {
        return firstname + " " + lastname;
    }
}
