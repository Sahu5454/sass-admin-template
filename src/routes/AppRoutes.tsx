import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { DefaultDashboard } from '../pages/Dashboard/DefaultDashboard';
import {
  BlogDashboard,
  CryptoDashboard,
  JobsDashboard,
  SaasDashboard,
} from '../pages/Dashboard/SubDashboards';
import {
  CalendarPage,
  ChatPage,
  EmailInboxPage,
  FileManagerPage,
  KanbanPage,
} from '../pages/Apps/AppsPages';
import {
  CartPage,
  CheckoutPage,
  CustomersPage,
  OrdersPage,
  ProductDetailsPage,
  ProductsPage,
  ShopsPage,
} from '../pages/Ecommerce/EcommercePages';
import {
  CrmActivitiesPage,
  CrmCompaniesPage,
  CrmContactsPage,
  CrmDealsPage,
  CrmLeadsPage,
} from '../pages/CRM/CrmPages';
import {
  ProjectGridPage,
  ProjectListPage,
  ProjectOverviewPage,
  ProjectTasksPage,
} from '../pages/Projects/ProjectPages';
import {
  InvoiceCreatePage,
  InvoiceDetailsPage,
  InvoiceListPage,
} from '../pages/Invoices/InvoicePages';
import {
  AccountSettingsPage,
  UserActivityPage,
  UserProfilePage,
} from '../pages/Profile/ProfilePages';
import {
  ComingSoonPage,
  ConfirmEmailPage,
  ErrorPage,
  LockScreenPage,
  LoginPage,
  MaintenancePage,
  RecoverPasswordPage,
  RegisterPage,
  StarterPage,
} from '../pages/Authentication/AuthAndUtilityPages';
import { UIElementsPage } from '../pages/Showcase/UIElementsPage';
import { FormsPage, TablesPage } from '../pages/Showcase/FormsAndTablesPage';
import {
  ChartsShowcasePage,
  ExtraPage,
  IconsShowcasePage,
  MapsShowcasePage,
} from '../pages/Showcase/ChartsIconsMapsExtraPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Dashboards */}
      <Route path="/" element={<DefaultDashboard />} />
      <Route path="/dashboard/saas" element={<SaasDashboard />} />
      <Route path="/dashboard/crypto" element={<CryptoDashboard />} />
      <Route path="/dashboard/blog" element={<BlogDashboard />} />
      <Route path="/dashboard/jobs" element={<JobsDashboard />} />

      {/* Apps */}
      <Route path="/apps/calendar" element={<CalendarPage />} />
      <Route path="/apps/chat" element={<ChatPage />} />
      <Route path="/apps/email-inbox" element={<EmailInboxPage />} />
      <Route path="/apps/kanban" element={<KanbanPage />} />
      <Route path="/apps/file-manager" element={<FileManagerPage />} />

      {/* Ecommerce */}
      <Route path="/ecommerce/products" element={<ProductsPage viewMode="list" />} />
      <Route path="/ecommerce/product-grid" element={<ProductsPage viewMode="grid" />} />
      <Route path="/ecommerce/product-details" element={<ProductDetailsPage />} />
      <Route path="/ecommerce/orders" element={<OrdersPage />} />
      <Route path="/ecommerce/customers" element={<CustomersPage />} />
      <Route path="/ecommerce/cart" element={<CartPage />} />
      <Route path="/ecommerce/checkout" element={<CheckoutPage />} />
      <Route path="/ecommerce/shops" element={<ShopsPage />} />

      {/* CRM */}
      <Route path="/crm/contacts" element={<CrmContactsPage />} />
      <Route path="/crm/companies" element={<CrmCompaniesPage />} />
      <Route path="/crm/deals" element={<CrmDealsPage />} />
      <Route path="/crm/leads" element={<CrmLeadsPage />} />
      <Route path="/crm/activities" element={<CrmActivitiesPage />} />

      {/* Projects */}
      <Route path="/projects/grid" element={<ProjectGridPage />} />
      <Route path="/projects/list" element={<ProjectListPage />} />
      <Route path="/projects/overview" element={<ProjectOverviewPage />} />
      <Route path="/projects/tasks" element={<ProjectTasksPage />} />

      {/* Invoices */}
      <Route path="/invoices/list" element={<InvoiceListPage />} />
      <Route path="/invoices/details" element={<InvoiceDetailsPage />} />
      <Route path="/invoices/create" element={<InvoiceCreatePage />} />

      {/* Profile */}
      <Route path="/profile" element={<UserProfilePage />} />
      <Route path="/profile/settings" element={<AccountSettingsPage />} />
      <Route path="/profile/activity" element={<UserActivityPage />} />

      {/* Auth & Utility */}
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register" element={<RegisterPage />} />
      <Route path="/auth/recover-password" element={<RecoverPasswordPage />} />
      <Route path="/auth/lock-screen" element={<LockScreenPage />} />
      <Route path="/auth/confirm-email" element={<ConfirmEmailPage />} />
      <Route path="/utility/starter" element={<StarterPage />} />
      <Route path="/utility/maintenance" element={<MaintenancePage />} />
      <Route path="/utility/coming-soon" element={<ComingSoonPage />} />
      <Route path="/utility/404" element={<ErrorPage code="404" />} />
      <Route path="/utility/500" element={<ErrorPage code="500" />} />

      {/* UI Elements */}
      <Route path="/ui/alerts" element={<UIElementsPage section="alerts" />} />
      <Route path="/ui/buttons" element={<UIElementsPage section="buttons" />} />
      <Route path="/ui/cards" element={<UIElementsPage section="cards" />} />
      <Route path="/ui/carousel" element={<UIElementsPage section="carousel" />} />
      <Route path="/ui/dropdowns" element={<UIElementsPage section="dropdowns" />} />
      <Route path="/ui/grid" element={<UIElementsPage section="grid" />} />
      <Route path="/ui/images" element={<UIElementsPage section="images" />} />
      <Route path="/ui/modals" element={<UIElementsPage section="modals" />} />
      <Route path="/ui/progress" element={<UIElementsPage section="progress" />} />
      <Route path="/ui/notifications" element={<UIElementsPage section="notifications" />} />
      <Route path="/ui/tabs" element={<UIElementsPage section="tabs" />} />
      <Route path="/ui/typography" element={<UIElementsPage section="typography" />} />

      {/* Forms */}
      <Route path="/forms/basic" element={<FormsPage section="basic" />} />
      <Route path="/forms/layouts" element={<FormsPage section="layouts" />} />
      <Route path="/forms/validation" element={<FormsPage section="validation" />} />
      <Route path="/forms/advanced" element={<FormsPage section="advanced" />} />
      <Route path="/forms/editors" element={<FormsPage section="editors" />} />
      <Route path="/forms/uploads" element={<FormsPage section="uploads" />} />

      {/* Tables */}
      <Route path="/tables/basic" element={<TablesPage section="basic" />} />
      <Route path="/tables/data" element={<TablesPage section="data" />} />
      <Route path="/tables/responsive" element={<TablesPage section="responsive" />} />
      <Route path="/tables/editable" element={<TablesPage section="editable" />} />

      {/* Charts */}
      <Route path="/charts/apex" element={<ChartsShowcasePage library="ApexCharts" />} />
      <Route path="/charts/chartjs" element={<ChartsShowcasePage library="Chart.js" />} />
      <Route path="/charts/echarts" element={<ChartsShowcasePage library="ECharts" />} />
      <Route path="/charts/knob" element={<ChartsShowcasePage library="Knob Charts" />} />

      {/* Icons */}
      <Route path="/icons/boxicons" element={<IconsShowcasePage family="Boxicons" />} />
      <Route path="/icons/mdi" element={<IconsShowcasePage family="Material Design Icons" />} />
      <Route path="/icons/fontawesome" element={<IconsShowcasePage family="Font Awesome" />} />

      {/* Maps */}
      <Route path="/maps/google" element={<MapsShowcasePage mapType="Google Maps" />} />
      <Route path="/maps/vector" element={<MapsShowcasePage mapType="Vector Maps" />} />

      {/* Extra Pages */}
      <Route path="/extra/pricing" element={<ExtraPage section="pricing" />} />
      <Route path="/extra/faqs" element={<ExtraPage section="faqs" />} />
      <Route path="/extra/timeline" element={<ExtraPage section="timeline" />} />
      <Route path="/extra/gallery" element={<ExtraPage section="gallery" />} />
      <Route path="/extra/search" element={<ExtraPage section="search" />} />
      <Route path="/extra/contacts" element={<ExtraPage section="contacts" />} />

      <Route path="*" element={<Navigate to="/utility/404" replace />} />
    </Routes>
  );
};
