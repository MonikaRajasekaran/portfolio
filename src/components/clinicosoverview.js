import React from 'react';
import { Link } from 'react-router-dom';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import clinicImg from '../assets/clinic.png';
import clinic1Img from '../assets/clinic1.png';
import clinic2Img from '../assets/clinic2.png';
import clinic3Img from '../assets/clinic3.png';
import ClinicOSDemoCredentials from './ClinicOSDemoCredentials';

const CLINIC_SCREENSHOTS = [
  { src: clinicImg, alt: 'ClinicOS sign-in screen', caption: 'ClinicOS Sign In & Patient Portal' },
  { src: clinic1Img, alt: 'ClinicOS multi-clinic account view', caption: 'Multi-Clinic Account & Role Switcher' },
  { src: clinic2Img, alt: 'ClinicOS doctors directory', caption: 'Doctors Directory & Consultation Fees' },
  { src: clinic3Img, alt: 'ClinicOS doctors availability slots', caption: 'Doctor Profiles & Availability' },
];

function ClinicOSOverview() {
  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section>
      <div id="__next" data-reactroot="">
        <div
          style={{
            position: 'fixed',
            zIndex: 9999,
            top: '60px',
            right: '16px',
            bottom: '16px',
            left: '16px',
            pointerEvents: 'none',
          }}
        ></div>
        <div className="w-screen min-h-screen flex flex-col colors_thLight__C_ILS bg-[#fff]">
          <div className="w-full flex flex-col justify-center items-center bg-[#f1f1fa] drop-shadow-lg z-10 px-4 py-4">
            <div className="flex justify-between items-start w-full max-w-[1050px]">
              <div className="flex gap-2 md:gap-4 items-start">
                <div className="w-[30px] md:w-[35px] h-[30px] md:h-[35px] bg-secondary rounded-full drop-shadow-md border-[1px] border-gray-300 flex justify-center items-center cursor-pointer">
                  <Link to="/">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/5111/5111424.png"
                      alt="back"
                    />
                  </Link>
                </div>
                <div>
                  <h3 className="text-portfolio-highlighter text-xl md:text-3xl font-manrope font-extrabold max-w-fit md:max-w-full">
                    ClinicOS — Multi-Clinic Healthcare Platform
                  </h3>
                  <p className="text-portfolio-text-dark my-2 text-sm md:text-base font-rubik font-normal">
                    Multi-Tenant Healthcare Operations SaaS
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="md:flex flex-col md:flex-row justify-center gap-4 transition duration-500 overflow-y-auto p-5 md:p-24"
            id="details_page"
          >
            <div className="hidden md:block sticky top-4 md:top-0 max-w-[280px] text-sm">
              <ul className="list-none flex flex-col gap-2 mt-8">
                <li>
                  <a
                    href="#core-concept"
                    onClick={scrollToSection('core-concept')}
                    className="h-full flex cursor-pointer items-center hover:no-underline px-6 py-2 rounded-full font-rubik font-semibold text-portfolio-text-light"
                  >
                    Core Concept
                  </a>
                </li>
                <li>
                  <a
                    href="#workflow"
                    onClick={scrollToSection('workflow')}
                    className="h-full flex cursor-pointer items-center hover:no-underline px-6 py-2 rounded-full font-rubik font-semibold text-portfolio-text-light"
                  >
                    How the System Works
                  </a>
                </li>
                <li>
                  <a
                    href="#architecture"
                    onClick={scrollToSection('architecture')}
                    className="h-full flex cursor-pointer items-center hover:no-underline px-6 py-2 rounded-full font-rubik font-semibold text-portfolio-text-light"
                  >
                    Technical Architecture
                  </a>
                </li>
                <li>
                  <a
                    href="#modules"
                    onClick={scrollToSection('modules')}
                    className="h-full flex cursor-pointer items-center hover:no-underline px-6 py-2 rounded-full font-rubik font-semibold text-portfolio-text-light"
                  >
                    Main Modules
                  </a>
                </li>
                <li>
                  <a
                    href="#demo-access"
                    onClick={scrollToSection('demo-access')}
                    className="h-full flex cursor-pointer items-center hover:no-underline px-6 py-2 rounded-full font-rubik font-semibold text-portfolio-text-light"
                  >
                    Demo Access
                  </a>
                </li>
              </ul>
            </div>

            <div className="pb-10 my-8 max-w-[800px] w-full">
              <div className="bg-[#f1f1fa] p-6 md:p-10 rounded-xl">
                <section className="styles_milestone__Qzjm7" id="core-concept">
                  <div className="html-parser">
                    <div>
                      <div>
                        <span className="leading-relaxed">
                          <h1>Core Concept</h1>
                          <p>
                            <strong>ClinicOS</strong> is a multi-clinic healthcare operations and
                            management platform.
                          </p>
                          <p>
                            One platform owner manages multiple independent clinics, while each
                            clinic operates as a separate tenant with its own:
                          </p>
                          <ul>
                            <li>Patients</li>
                            <li>Doctors and staff</li>
                            <li>Branches</li>
                            <li>Appointments</li>
                            <li>Consultations and prescriptions</li>
                            <li>Pharmacy inventory and sales</li>
                            <li>Laboratory orders and reports</li>
                            <li>Billing and financial records</li>
                            <li>Notifications and audit logs</li>
                          </ul>
                          <h2>Role Separation</h2>
                          <p>
                            The platform separates platform administration from individual clinic
                            operations:
                          </p>
                          <ul>
                            <li>
                              <strong>Super admins</strong> manage clinics, licences, payments, and
                              platform-wide reporting.
                            </li>
                            <li>
                              <strong>Clinic owners and staff</strong> manage their clinic&apos;s
                              day-to-day activities.
                            </li>
                            <li>
                              <strong>Patients</strong> can request access through a separate
                              patient portal.
                            </li>
                          </ul>
                        </span>

                        <span>
                          <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {CLINIC_SCREENSHOTS.map((shot) => (
                              <div key={shot.caption} className="inline-flex flex-col text-center">
                                <div data-rmiz-wrap="visible">
                                  <div className="image-container">
                                    <Zoom>
                                      <img
                                        src={shot.src}
                                        alt={shot.alt}
                                        className="real-image relative duration-700 ease-in-out rounded-lg shadow-sm"
                                      />
                                    </Zoom>
                                  </div>
                                </div>
                                <p className="mt-2">{shot.caption}</p>
                              </div>
                            ))}
                          </div>
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="styles_milestone__Qzjm7" id="workflow">
                  <div className="html-parser">
                    <div>
                      <div>
                        <span className="leading-relaxed">
                          <h1>How the System Works</h1>
                          <p>A typical clinic workflow is:</p>
                          <ol className="ml-6 list-decimal">
                            <li>A patient is registered.</li>
                            <li>Reception staff creates or approves an appointment.</li>
                            <li>A doctor conducts a consultation.</li>
                            <li>The doctor creates a prescription and/or laboratory order.</li>
                            <li>The pharmacist dispenses medicines.</li>
                            <li>The laboratory processes tests and produces reports.</li>
                            <li>
                              Billing records services, pharmacy purchases, payments, refunds, and
                              invoices.
                            </li>
                            <li>
                              Reports and audit trails provide operational and financial visibility.
                            </li>
                          </ol>
                          <p className="mt-3">
                            Key screens for this workflow include the patient page, appointments,
                            consultations, pharmacy, and laboratory.
                          </p>
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="styles_milestone__Qzjm7" id="architecture">
                  <div className="html-parser">
                    <div>
                      <div>
                        <span className="leading-relaxed">
                          <h1>Technical Architecture</h1>
                          <ul>
                            <li>
                              <strong>Frontend:</strong> Next.js 15, React 19, TypeScript, Tailwind
                              CSS
                            </li>
                            <li>
                              <strong>Backend:</strong> Supabase PostgreSQL
                            </li>
                            <li>
                              <strong>Authentication:</strong> Supabase Auth
                            </li>
                            <li>
                              <strong>File storage:</strong> Private Supabase Storage
                            </li>
                            <li>
                              <strong>Security:</strong> PostgreSQL Row Level Security
                            </li>
                            <li>
                              <strong>PDF generation:</strong> Invoice, prescription, receipt, and
                              report PDFs
                            </li>
                            <li>
                              <strong>Automation:</strong> Supabase Edge Functions and scheduled
                              jobs
                            </li>
                            <li>
                              <strong>Testing:</strong> Vitest and Playwright
                            </li>
                          </ul>
                          <h2>Database-Level Tenant Isolation</h2>
                          <p>
                            The central security rule is: <strong>database-level tenant isolation</strong>.
                            Every clinic record belongs to a specific <code>tenant_id</code>, and
                            database policies prevent users from seeing or changing another
                            clinic&apos;s data. The browser cannot safely bypass these
                            restrictions.
                          </p>
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="styles_milestone__Qzjm7" id="modules">
                  <div className="html-parser">
                    <div>
                      <div>
                        <span className="leading-relaxed">
                          <h1>Main Modules</h1>
                          <ul>
                            <li>
                              <strong>Clinic management:</strong> tenants, branches, staff, roles,
                              licences
                            </li>
                            <li>
                              <strong>Clinical operations:</strong> patients, doctors, appointments,
                              consultations
                            </li>
                            <li>
                              <strong>Pharmacy:</strong> medicines, batches, stock, purchases,
                              suppliers, POS
                            </li>
                            <li>
                              <strong>Laboratory:</strong> test catalogue, orders, samples, results,
                              reports
                            </li>
                            <li>
                              <strong>Billing:</strong> invoices, payments, refunds, credit notes,
                              tax
                            </li>
                            <li>
                              <strong>Finance:</strong> revenue, collections, expenses, doctor and
                              branch performance
                            </li>
                            <li>
                              <strong>Reporting:</strong> clinic and platform reports with CSV/PDF
                              exports
                            </li>
                            <li>
                              <strong>Patient portal:</strong> approved account access,
                              appointments, prescriptions, lab reports
                            </li>
                            <li>
                              <strong>Compliance:</strong> audit trails, document access logs,
                              retention, security controls
                            </li>
                          </ul>
                          <p className="mt-3">
                            In short, ClinicOS is designed as a secure, tenant-isolated SaaS system
                            for running a complete clinic or network of clinics, rather than as a
                            single standalone appointment application.
                          </p>
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="styles_milestone__Qzjm7" id="demo-access">
                  <div className="html-parser">
                    <div>
                      <div>
                        <span className="leading-relaxed">
                          <h1>Demo Access</h1>
                          <p>
                            Recruiters and reviewers can sign in directly on{' '}
                            <a
                              href="https://hospital-management-c8hn.vercel.app/"
                              target="_blank"
                              rel="noreferrer"
                              className="text-portfolio-highlighter underline"
                            >
                              ClinicOS
                            </a>{' '}
                            using the demo Clinic Owner account below:
                          </p>
                        </span>
                        <ClinicOSDemoCredentials />
                      </div>
                    </div>
                  </div>
                </section>

                <div className="py-4 md:py-8">
                  <div className="flex flex-col items-center md:flex-row gap-6 md:gap-4 mt-4">
                    <a
                      href="https://hospital-management-c8hn.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="bg-secondary shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-center mb-2 md:mb-0 text-portfolio-highlighter border-portfolio-highlighter"
                    >
                      View Website
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClinicOSOverview;
