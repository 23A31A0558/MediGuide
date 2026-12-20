package com.mediguide.controller;

import com.mediguide.entity.*;
import com.mediguide.service.HospitalService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class HospitalController {
    private final HospitalService service;

    public HospitalController(HospitalService service) {
        this.service = service;
    }

    @GetMapping("/departments")
    public List<Department> listDepartment() {
        return service.listDepartment();
    }

    @PostMapping("/admin/departments")
    @ResponseStatus(HttpStatus.CREATED)
    public Department createDepartment(@Valid @RequestBody Department item) {
        return service.saveDepartment(null, item);
    }

    @PutMapping("/admin/departments/{id}")
    public Department updateDepartment(@PathVariable Long id, @Valid @RequestBody Department item) {
        return service.saveDepartment(id, item);
    }

    @DeleteMapping("/admin/departments/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDepartment(@PathVariable Long id) {
        service.deleteDepartment(id);
    }

    @GetMapping("/doctors")
    public List<Doctor> listDoctor() {
        return service.listDoctor();
    }

    @PostMapping("/admin/doctors")
    @ResponseStatus(HttpStatus.CREATED)
    public Doctor createDoctor(@Valid @RequestBody Doctor item) {
        return service.saveDoctor(null, item);
    }

    @PutMapping("/admin/doctors/{id}")
    public Doctor updateDoctor(@PathVariable Long id, @Valid @RequestBody Doctor item) {
        return service.saveDoctor(id, item);
    }

    @DeleteMapping("/admin/doctors/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDoctor(@PathVariable Long id) {
        service.deleteDoctor(id);
    }

    @GetMapping("/routes")
    public List<NavigationRoute> listNavigationRoute() {
        return service.listNavigationRoute();
    }

    @PostMapping("/admin/routes")
    @ResponseStatus(HttpStatus.CREATED)
    public NavigationRoute createNavigationRoute(@Valid @RequestBody NavigationRoute item) {
        return service.saveNavigationRoute(null, item);
    }

    @PutMapping("/admin/routes/{id}")
    public NavigationRoute updateNavigationRoute(@PathVariable Long id, @Valid @RequestBody NavigationRoute item) {
        return service.saveNavigationRoute(id, item);
    }

    @DeleteMapping("/admin/routes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteNavigationRoute(@PathVariable Long id) {
        service.deleteNavigationRoute(id);
    }

    @GetMapping("/information")
    public List<HospitalInformation> listHospitalInformation() {
        return service.listHospitalInformation();
    }

    @PostMapping("/admin/information")
    @ResponseStatus(HttpStatus.CREATED)
    public HospitalInformation createHospitalInformation(@Valid @RequestBody HospitalInformation item) {
        return service.saveHospitalInformation(null, item);
    }

    @PutMapping("/admin/information/{id}")
    public HospitalInformation updateHospitalInformation(@PathVariable Long id, @Valid @RequestBody HospitalInformation item) {
        return service.saveHospitalInformation(id, item);
    }

    @DeleteMapping("/admin/information/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteHospitalInformation(@PathVariable Long id) {
        service.deleteHospitalInformation(id);
    }

    @GetMapping("/faqs")
    public List<Faq> listFaq() {
        return service.listFaq();
    }

    @PostMapping("/admin/faqs")
    @ResponseStatus(HttpStatus.CREATED)
    public Faq createFaq(@Valid @RequestBody Faq item) {
        return service.saveFaq(null, item);
    }

    @PutMapping("/admin/faqs/{id}")
    public Faq updateFaq(@PathVariable Long id, @Valid @RequestBody Faq item) {
        return service.saveFaq(id, item);
    }

    @DeleteMapping("/admin/faqs/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFaq(@PathVariable Long id) {
        service.deleteFaq(id);
    }

    public record Question(@NotBlank @Size(max = 300) String question) {}

    @PostMapping("/faqs/ask")
    public Map<String, String> ask(@Valid @RequestBody Question input) {
        return Map.of("answer", service.answer(input.question()));
    }

    @PostMapping("/feedback")
    @ResponseStatus(HttpStatus.CREATED)
    public void submit(@Valid @RequestBody Feedback entry) {
        service.submit(entry);
    }

    @GetMapping("/admin/feedback")
    public List<Feedback> feedback() {
        return service.messages();
    }

    @GetMapping("/admin/counts")
    public Map<String, Long> counts() {
        return service.counts();
    }
}
