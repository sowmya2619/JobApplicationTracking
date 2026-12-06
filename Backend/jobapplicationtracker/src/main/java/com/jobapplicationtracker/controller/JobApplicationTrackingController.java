
package com.jobapplicationtracker.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobapplicationtracker.entity.JobApplicationTracking;
import com.jobapplicationtracker.service.JobApplicationTrackingServiceInt;

@RestController
@RequestMapping("/jobapplicationtracking")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationTrackingController {

    @Autowired
    JobApplicationTrackingServiceInt jobApplicationTrackingServiceInt;

    // Create job application
    @PostMapping("/Post")
    JobApplicationTracking createJobApplication(
            @RequestBody JobApplicationTracking application) {

        return jobApplicationTrackingServiceInt.saveApplication(application);
    }

    // Get job application using ID
    @GetMapping("/GetById/{id}")
    JobApplicationTracking getJobApplication(@PathVariable Long id) {

        return jobApplicationTrackingServiceInt.getApplicationById(id);
    }

    // Get all job applications
    @GetMapping("/Get")
    List<JobApplicationTracking> getAllJobApplications() {

        return jobApplicationTrackingServiceInt.getAllApplications();
    }

    // Get job applications using company name and status
    @GetMapping("/GetByCompanyAndStatus/{companyName}/{status}")
    List<JobApplicationTracking> getJobApplications(
            @PathVariable String companyName,
            @PathVariable String status) {

        return jobApplicationTrackingServiceInt
                .getApplicationsByCompanyAndStatus(companyName, status);
    }

    // Update job application
    @PutMapping("/Put/{id}")
    JobApplicationTracking updateJobApplication(
            @RequestBody JobApplicationTracking application,
            @PathVariable Long id) {

        return jobApplicationTrackingServiceInt
                .updateApplication(id, application);
    }

    // Delete job application
    @DeleteMapping("/Delete/{id}")
    void deleteJobApplication(@PathVariable Long id) {

        jobApplicationTrackingServiceInt.deleteApplication(id);
    }
}
