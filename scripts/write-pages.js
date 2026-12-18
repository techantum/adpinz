const fs = require("fs");
const path = require("path");

const pages = [
  ["app/(public)/page.tsx", "home", "HomeScreen"],
  ["app/(public)/cart/page.tsx", "cart", "CartScreen"],
  ["app/(public)/campaigns/page.tsx", "advertiser-campaigns", "AdvertiserCampaignsScreen"],
  ["app/(public)/services/[slug]/page.tsx", "service-detail", "ServiceDetailScreen"],
  ["app/login/page.tsx", "login", "LoginScreen"],
  ["app/select-role/page.tsx", "select-role", "SelectRoleScreen"],
  ["app/provider/page.tsx", null, null, "/provider/dashboard"],
  ["app/provider/dashboard/page.tsx", "provider-dashboard", "ProviderDashboardScreen"],
  ["app/provider/hoardings/page.tsx", "hoardings-list", "HoardingsListScreen"],
  ["app/provider/hoardings/new/page.tsx", "hoarding-new", "HoardingNewScreen"],
  ["app/provider/hoardings/[id]/edit/page.tsx", "hoarding-edit", "HoardingEditScreen"],
  ["app/provider/calendar/page.tsx", "calendar", "CalendarScreen"],
  ["app/provider/partners/page.tsx", "partners", "PartnersScreen"],
  ["app/provider/partners/new/page.tsx", "partner-new", "PartnerNewScreen"],
  ["app/provider/partners/[id]/edit/page.tsx", "partner-edit", "PartnerEditScreen"],
  ["app/provider/bookings/page.tsx", "bookings", "BookingsScreen"],
  ["app/provider/bookings/new/page.tsx", "booking-new", "BookingNewScreen"],
  ["app/provider/bookings/[id]/edit/page.tsx", "booking-edit", "BookingEditScreen"],
  ["app/provider/enquiries-quotations/page.tsx", "enquiries", "EnquiriesScreen"],
  ["app/provider/enquiries-quotations/new/page.tsx", "quotation-new", "QuotationNewScreen"],
  ["app/provider/customers/page.tsx", "customers", "CustomersScreen"],
  ["app/provider/customers/new/page.tsx", "customer-new", "CustomerNewScreen"],
  ["app/provider/customers/[id]/edit/page.tsx", "customer-edit", "CustomerEditScreen"],
  ["app/provider/campaigns/page.tsx", "campaigns-proof", "CampaignsProofScreen"],
  ["app/provider/campaigns/proof/page.tsx", "site-proof", "SiteProofScreen"],
  ["app/provider/payments/page.tsx", "payments", "PaymentsScreen"],
  ["app/provider/payments/new/page.tsx", "payment-new", "PaymentNewScreen"],
  ["app/provider/reports/page.tsx", "reports", "ReportsScreen"],
  ["app/provider/integrations/page.tsx", "integrations", "IntegrationsScreen"],
  ["app/provider/business-profile/page.tsx", "business-profile", "BusinessProfileScreen"],
  ["app/provider/master-data/page.tsx", "master-data", "MasterDataScreen"],
  ["app/provider/master-data/new/page.tsx", "master-new", "MasterNewScreen"],
  ["app/provider/master-data/[id]/edit/page.tsx", "master-edit", "MasterEditScreen"],
  ["app/provider/settings/page.tsx", "settings", "SettingsScreen"],
  ["app/admin/page.tsx", null, null, "/admin/dashboard"],
  ["app/admin/dashboard/page.tsx", "admin-dashboard", "AdminDashboardScreen"],
  ["app/admin/providers/page.tsx", "admin-providers", "AdminProvidersScreen"],
  ["app/admin/inventory/page.tsx", "admin-inventory", "AdminInventoryScreen"],
  ["app/admin/bookings/page.tsx", "admin-bookings", "AdminBookingsScreen"],
  ["app/admin/roles/page.tsx", "admin-roles", "AdminRolesScreen"],
  ["app/admin/catalog/page.tsx", "admin-catalog", "AdminCatalogScreen"],
  ["app/admin/cms/page.tsx", "admin-cms", "AdminCmsScreen"],
  ["app/admin/settings/page.tsx", "admin-settings", "AdminSettingsScreen"],
];

for (const [file, slug, exportName, redirectTo] of pages) {
  const full = path.join("d:/Projects/Adpinz", file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  if (redirectTo) {
    fs.writeFileSync(
      full,
      `import { redirect } from "next/navigation";\n\nexport default function Page() {\n  redirect("${redirectTo}");\n}\n`
    );
    continue;
  }
  fs.writeFileSync(
    full,
    `import { ScreenPage } from "@/components/stitch/ScreenPage";\nimport { ${exportName} } from "@/components/screens/${slug}";\n\nexport default function Page() {\n  return (\n    <ScreenPage>\n      <${exportName} />\n    </ScreenPage>\n  );\n}\n`
  );
}

if (fs.existsSync("d:/Projects/Adpinz/app/page.tsx")) {
  fs.unlinkSync("d:/Projects/Adpinz/app/page.tsx");
}
console.log("wrote", pages.length, "pages");
