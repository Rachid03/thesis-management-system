package com.uspn.thesis.user.service;

import com.uspn.thesis.user.dto.UserRequestDTO;
import com.uspn.thesis.user.dto.UserResponseDTO;

import java.util.List;

public interface UserService {

    UserResponseDTO createUser(UserRequestDTO request);

    List<UserResponseDTO> getAllUsers();

    UserResponseDTO getUserById(Long id);

    void deleteUser(Long id);
    public UserResponseDTO updateUser(Long id, UserRequestDTO request);

}