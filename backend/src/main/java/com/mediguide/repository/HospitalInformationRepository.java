package com.mediguide.repository;

import com.mediguide.entity.HospitalInformation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HospitalInformationRepository extends JpaRepository<HospitalInformation, Long> {
}
