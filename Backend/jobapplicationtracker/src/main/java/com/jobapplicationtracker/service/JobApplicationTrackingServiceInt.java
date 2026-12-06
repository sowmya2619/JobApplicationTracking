
package com.jobapplicationtracker.service;

import java.util.List;
import com.jobapplicationtracker.entity.JobApplicationTracking;

public interface JobApplicationTrackingServiceInt {

    // Create
    JobApplicationTracking saveApplication(JobApplicationTracking application);

    // Read all
    List<JobApplicationTracking> getAllApplications();

    // Read by ID
    JobApplicationTracking getApplicationById(Long id);

    // Read by specific fields (two parameters)
    List<JobApplicationTracking> getApplicationsByCompanyAndStatus(
            String companyName, String status);

    // Update
    JobApplicationTracking updateApplication(
            Long id, JobApplicationTracking application);

    // Delete
    void deleteApplication(Long id);

}
