package com.uspn.thesis.user.dto;

import com.uspn.thesis.user.entity.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRequestDTO {

    private String firstName;

    private String lastName;

    private String email;

    private Role role;

}