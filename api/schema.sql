CREATE TABLE subscriber_applications (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    reference_code VARCHAR(40) NOT NULL,
    applicant_data LONGTEXT NOT NULL,
    proof_of_billing_file VARCHAR(255) NOT NULL,
    valid_id_file VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_subscriber_applications_reference (reference_code),
    KEY idx_subscriber_applications_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
