import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import AppointmentForm from "@/components/AppointmentForm";
import { getImage } from "@/assets/assets";

const BookPage = () => (
  <Layout>
    <Seo title="Book Auto Repair Detroit | Sales & Service" description="Request a tire, alignment, brake, suspension, or auto repair appointment in Detroit. Send an email request or call Sales & Service directly." path="/book" image={getImage("diagnostics").url} />
    <PageHero eyebrow="Appointments" title="Request Auto Service in Detroit" text="Tell us about the vehicle and choose email or phone. We'll confirm availability before your visit." imageKey="diagnostics" />
    <section className="section-shell section-pad"><AppointmentForm /></section>
  </Layout>
);

export default BookPage;
