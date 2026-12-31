export function onboardingStatusLabel(status: string): string {
  switch (status) {
    case "PROFILE_INCOMPLETE":
      return "Onboarding Incomplete";
    case "DRAFT":
      return "Draft";
    case "VERIFICATION_PENDING":
      return "Onboarding Incomplete";
    case "SUBMITTED_FOR_APPROVAL":
    case "UNDER_REVIEW":
      return "Under Review";
    case "CHANGES_REQUIRED":
      return "Changes Required";
    case "RESUBMITTED":
      return "Resubmitted";
    case "APPROVED":
      return "Approved";
    case "REJECTED":
      return "Rejected";
    case "SUSPENDED":
      return "Suspended";
    case "INACTIVE":
      return "Inactive";
    case "ARCHIVED":
      return "Archived";
    default:
      return status;
  }
}

export function documentStatusLabel(status: string): string {
  switch (status) {
    case "NOT_UPLOADED":
      return "Not Uploaded";
    case "UPLOADED":
      return "Submitted";
    case "UNDER_REVIEW":
      return "Under Review";
    case "VERIFIED":
      return "Verified";
    case "CORRECTION_REQUIRED":
      return "Correction Required";
    case "REJECTED":
      return "Rejected";
    case "EXPIRED":
      return "Expired";
    case "NOT_APPLICABLE":
      return "Not Applicable";
    default:
      return status;
  }
}
