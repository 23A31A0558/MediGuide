package com.mediguide.service;

import com.mediguide.entity.*;
import com.mediguide.repository.*;
import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional
public class HospitalService {
    @Autowired private DepartmentRepository departments;
    @Autowired private DoctorRepository doctors;
    @Autowired private NavigationRouteRepository routes;
    @Autowired private HospitalInformationRepository information;
    @Autowired private FaqRepository faqs;
    @Autowired private FeedbackRepository feedback;

    private void require(JpaRepository<?, Long> repository, Long id) {
        if (!repository.existsById(id))
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Record not found. Refresh the page.");
    }

    public List<Department> listDepartment() {
        return departments.findAll(Sort.by("id"));
    }

    public Department saveDepartment(Long id, Department item) {
        if (id != null) require(departments, id);
        item.name = item.name.strip();
        item.description = item.description.strip();
        item.floorNumber = item.floorNumber.strip();
        item.roomNumber = item.roomNumber.strip();
        item.id = id;
        return departments.save(item);
    }

    public void deleteDepartment(Long id) {
        require(departments, id);
        departments.deleteById(id);
    }

    public List<Doctor> listDoctor() {
        return doctors.findAll(Sort.by("id"));
    }

    public Doctor saveDoctor(Long id, Doctor item) {
        if (id != null) require(doctors, id);
        item.name = item.name.strip();
        item.specialization = item.specialization.strip();
        item.roomNumber = item.roomNumber.strip();
        item.availability = item.availability.strip();
        require(departments, item.departmentId);
        item.id = id;
        return doctors.save(item);
    }

    public void deleteDoctor(Long id) {
        require(doctors, id);
        doctors.deleteById(id);
    }

    public List<NavigationRoute> listNavigationRoute() {
        return routes.findAll(Sort.by("id"));
    }

    public NavigationRoute saveNavigationRoute(Long id, NavigationRoute item) {
        if (id != null) require(routes, id);
        item.startingLocation = item.startingLocation.strip();
        item.destination = item.destination.strip();
        item.directions = item.directions.strip();
        if (item.startingLocation.equalsIgnoreCase(item.destination))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose two different locations.");
        item.id = id;
        return routes.save(item);
    }

    public void deleteNavigationRoute(Long id) {
        require(routes, id);
        routes.deleteById(id);
    }

    public List<HospitalInformation> listHospitalInformation() {
        return information.findAll(Sort.by("id"));
    }

    public HospitalInformation saveHospitalInformation(Long id, HospitalInformation item) {
        if (id != null) require(information, id);
        item.title = item.title.strip();
        item.description = item.description.strip();
        item.id = id;
        return information.save(item);
    }

    public void deleteHospitalInformation(Long id) {
        require(information, id);
        information.deleteById(id);
    }

    public List<Faq> listFaq() {
        return faqs.findAll(Sort.by("id"));
    }

    public Faq saveFaq(Long id, Faq item) {
        if (id != null) require(faqs, id);
        item.question = item.question.strip();
        item.keywords = item.keywords.strip();
        item.answer = item.answer.strip();
        if (item.keywords.replace(",", "").isBlank())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enter at least one keyword.");
        item.id = id;
        return faqs.save(item);
    }

    public void deleteFaq(Long id) {
        require(faqs, id);
        faqs.deleteById(id);
    }

    public void submit(Feedback entry) {
        feedback.save(entry);
    }

    public List<Feedback> messages() {
        return feedback.findAll(Sort.by("createdAt").descending());
    }

    public Map<String, Long> counts() {
        return Map.of("departments", departments.count(), "doctors", doctors.count(), "feedback", feedback.count());
    }

    private String normalize(String text) {
        return " " + text.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", " ").strip() + " ";
    }

    // Whole words prevent "lab" from matching "available". Longest phrase wins.
    public String answer(String question) {
        String input = normalize(question);
        String best = null;
        int length = 0;
        for (Faq faq : listFaq()) {
            if (normalize(faq.question).equals(input)) return faq.answer;
            for (String keyword : faq.keywords.split(",")) {
                String phrase = normalize(keyword);
                if (!phrase.isBlank() && input.contains(phrase) && phrase.length() > length) {
                    best = faq.answer;
                    length = phrase.length();
                }
            }
        }
        if (best != null) return best;
        return listHospitalInformation().stream()
            .filter(info -> info.title.equalsIgnoreCase("Help desk"))
            .map(info -> info.description).findFirst()
            .orElse("Please visit main reception on the ground floor or dial extension 101.");
    }
}
