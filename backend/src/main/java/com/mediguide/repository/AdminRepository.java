package com.mediguide.repository;

import com.mediguide.entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    java.util.Optional<Admin> findByUsername(String username);
}
