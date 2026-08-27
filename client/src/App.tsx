import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import LocationPage from "./pages/LocationPage";
import { UK_LOCATIONS } from "./lib/locations";

// Service pages
import AccountancyPage from "./pages/services/Accountancy";
import VatReturnsPage from "./pages/services/VatReturns";
import PayrollPage from "./pages/services/Payroll";
import PensionFilingPage from "./pages/services/PensionFiling";
import PensionDeclarationPage from "./pages/services/PensionDeclaration";
import SelfAssessmentPage from "./pages/services/SelfAssessment";
import PersonalTaxReturnPage from "./pages/services/PersonalTaxReturn";
import HmrcEnquiryPage from "./pages/services/HmrcEnquiry";

// Contabil Romanian-language city pages
import ContabilHounslow from "./pages/contabil/ContabilHounslow";
import ContabilWolverhampton from "./pages/contabil/ContabilWolverhampton";
import ContabilDudley from "./pages/contabil/ContabilDudley";
import ContabilBirmingham from "./pages/contabil/ContabilBirmingham";
import ContabilWalsall from "./pages/contabil/ContabilWalsall";
import ContabilLondra from "./pages/contabil/ContabilLondra";
import ContabilWestLondon from "./pages/contabil/ContabilWestLondon";
import ContabilCoventry from "./pages/contabil/ContabilCoventry";
import ContabilLeicester from "./pages/contabil/ContabilLeicester";
import ContabilBristol from "./pages/contabil/ContabilBristol";

function Router() {
  return (
    <Switch>
      {/* Core pages */}
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/contact" component={Contact} />

      {/* Service pages */}
      <Route path="/services/accountancy" component={AccountancyPage} />
      <Route path="/services/vat-returns" component={VatReturnsPage} />
      <Route path="/services/payroll" component={PayrollPage} />
      <Route path="/services/pension-filing" component={PensionFilingPage} />
      <Route path="/services/pension-declaration" component={PensionDeclarationPage} />
      <Route path="/services/self-assessment" component={SelfAssessmentPage} />
      <Route path="/services/personal-tax-return" component={PersonalTaxReturnPage} />
      <Route path="/services/hmrc-tax-enquiry-defence" component={HmrcEnquiryPage} />

      {/* Romanian "Contabil in [City]" landing pages */}
      <Route path="/contabil-in-hounslow" component={ContabilHounslow} />
      <Route path="/contabil-in-wolverhampton" component={ContabilWolverhampton} />
      <Route path="/contabil-in-dudley" component={ContabilDudley} />
      <Route path="/contabil-in-birmingham" component={ContabilBirmingham} />
      <Route path="/contabil-in-walsall" component={ContabilWalsall} />
      <Route path="/contabil-in-londra" component={ContabilLondra} />
      <Route path="/contabil-in-west-london" component={ContabilWestLondon} />
      <Route path="/contabil-in-coventry" component={ContabilCoventry} />
      <Route path="/contabil-in-leicester" component={ContabilLeicester} />
      <Route path="/contabil-in-bristol" component={ContabilBristol} />

      {/* Dynamic English location landing pages — one per UK city */}
      {UK_LOCATIONS.map((loc) => (
        <Route
          key={loc.slug}
          path={`/accountant-in-${loc.slug}`}
          component={() => (
            <LocationPage
              city={loc.city}
              slug={loc.slug}
              region={loc.region}
              nearbyAreas={loc.nearbyAreas}
              customIntro={loc.customIntro}
            />
          )}
        />
      ))}

      {/* 404 */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
