import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import p1 from '../assets/p1.png'
import ClinicOSDemoCredentials from './ClinicOSDemoCredentials';

const Project = () => {
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState(false);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  const [showMoreAirbnb, setShowMoreAirbnb] = useState(false);

  const toggleShowMoreAirbnb = () => {
    setShowMoreAirbnb(!showMoreAirbnb);
  };

  const [showMoreInvoice, setShowMoreInvoice] = useState(false);

  const toggleShowMoreInvoice = () => {
    setShowMoreInvoice(!showMoreInvoice);
  };

  const [showMoreClinicOS, setShowMoreClinicOS] = useState(false);

  const toggleShowMoreClinicOS = () => {
    setShowMoreClinicOS(!showMoreClinicOS);
  };



  const handleClick = () => {
    navigate('/tripadvisor');
  };

  const handleClick1 = () => {
    navigate('/bulkmailoverview');
  };

  const handleInvoiceClick = () => {
    navigate('/invoiceoverview');
  };

  const handleClinicOSClick = () => {
    navigate('/clinicosoverview');
  };

  const handleClick3 = () => {
    navigate('/airbnboverview');
  };



  return (
    <section className="w-full flex justify-center pb-6 my-6" id="project-section">
      <div className="w-full max-w-[1050px] flex flex-col gap-0 justify-center md:py-8">
        <div id="skills" className="portfolio-highlighter flex gap-6 items-center my-8 justify-center md:justify-start w-full max-w-[1050px]">
          <h2 className="min-w-fit text-2xl md:text-4xl font-manrope font-extrabold flex gap-2 items-center">Projects</h2>
          <div className="portfolio-highlighter w-full md:w-full h-[2px] hidden md:block"></div>
        </div>
        <div className="bg-portfolio-fold-bg shadow-md w-full h-fit rounded-[20px] p-4 md:p-8 flex gap-4 flex-col justify-between mb-10">
          <div className="flex gap-4 flex-col md:flex-row flex-col-reverse justify-between">
            <div className="md:min-h-[350px] md:w-1/2 text-center md:text-left">
              <h3 className="text-portfolio-highlighter text-2xl md:text-4xl font-manrope font-extrabold">
                ClinicOS — Multi-Clinic Healthcare Platform
              </h3>

              <div className="text-portfolio-text-medium text-xs text-left md:text-sm font-rubik font-normal">
                <div className="html-parser">
                  <div>
                    <div>
                      <span className="leading-relaxed">
                        <p>
                          A multi-clinic healthcare operations and management SaaS platform where one
                          platform owner manages multiple independent clinics, each operating as an
                          isolated tenant with its own patients, doctors, branches, pharmacy,
                          laboratory, billing, and audit logs.
                        </p>

                        <p>Key highlights include:</p>

                        <ul>
                          <li>
                            Database-level tenant isolation enforced via PostgreSQL Row Level
                            Security (<code>tenant_id</code> policies) and Supabase Auth.
                          </li>
                          <li>
                            End-to-end clinical workflow: patient registration, appointments,
                            consultations, prescriptions, pharmacy POS, and laboratory reports.
                          </li>
                          <li>
                            Role separation across Super Admins, clinic owners/staff, and a
                            dedicated patient portal for appointments, prescriptions, and lab
                            reports.
                          </li>
                          <li>
                            Billing, finance, compliance audit trails, CSV/PDF exports (invoices,
                            prescriptions, receipts, lab reports), and Supabase Edge Functions.
                          </li>
                          <li>
                            Tested with Vitest and Playwright across Next.js 15, React 19, and
                            TypeScript.
                          </li>
                        </ul>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                  Next.js 15
                </div>

                <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                  React 19
                </div>

                <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                  TypeScript
                </div>

                {showMoreClinicOS && (
                  <>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Tailwind CSS
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Supabase PostgreSQL
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Supabase Auth
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Supabase Storage
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      PostgreSQL RLS
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Edge Functions
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      PDF Generation
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Vitest
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Playwright
                    </div>
                  </>
                )}

                <div
                  onClick={toggleShowMoreClinicOS}
                  className="cursor-pointer flex justify-center items-center rounded-[26px] px-4 py-1 text-portfolio-text-dark font-bold text-xs md:text-md"
                >
                  {showMoreClinicOS ? 'Show Less' : 'Show More'}

                  <svg
                    aria-hidden="true"
                    focusable="false"
                    className="svg-inline--fa fa-chevron-down ml-2"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d={
                        showMoreClinicOS
                          ? 'M207.9 271.4L16.6 80.3c-9.3-9.4-24.5-9.4-33.8 0L.7 62.4c-9.4 9.4-9.4 24.6 0 34L207.9 327.6c9.4 9.4 24.6 9.4 34 0L447.3 96.4c9.4-9.4 9.4-24.6 0-34l-17.1-17.9c-9.3-9.4-24.5-9.4-33.8 0L207.9 271.4z'
                          : 'M432.6 209.3L224 392.4 15.4 209.3c-9.5-9.2-24.7-8.9-33.9.7s-8.9 24.7.7 33.9L224 444.8l192.9-201c9.5-9.2 8.9-24.7-.7-33.9-9.6-9.6-24.8-9.9-34.4-.6z'
                      }
                    ></path>
                  </svg>
                </div>
              </div>

              <ClinicOSDemoCredentials />

              <div className="flex flex-col items-center md:flex-row gap-6 md:gap-4 mt-4">
                <button
                  onClick={handleClinicOSClick}
                  type="button"
                  className="chakra-button transition duration-300 shadow-md rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-2 border-portfolio-highlighter"
                >
                  View Project Details
                </button>

                <button className="chakra-button transition duration-300 shadow-md rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-2 border-portfolio-highlighter">
                  <a
                    href="https://hospital-management-c8hn.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project
                  </a>
                </button>
              </div>
            </div>

            <div className="md:h-[350px] relative md:w-5/12 rounded-[20px]">
              <div className="image-container undefined">
                <img
                  alt="ClinicOS Multi-Clinic Healthcare Platform"
                  src={p1}
                  className="md:h-[350px] h-[200px] object-contain real-image relative duration-700 ease-in-out grayscale-0 blur-0 scale-100"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-portfolio-fold-bg shadow-md w-full h-fit rounded-[20px] p-4 md:p-8 flex gap-4 flex-col justify-between mb-10">
          <div className="flex gap-4 flex-col md:flex-row flex-col-reverse justify-between">
            <div className="md:min-h-[350px] md:w-1/2 text-center md:text-left">
              <h3 className="text-portfolio-highlighter text-2xl md:text-4xl font-manrope font-extrabold">
                Invoice Management System
              </h3>

              <p className="text-portfolio-text-medium text-xs text-left md:text-sm font-rubik font-normal">
                <div className="html-parser">
                  <div>
                    <div>
                      <span className="leading-relaxed">
                        <p>
                          A modern SaaS-based Invoice Management System built with
                          Next.js and Firebase to help businesses manage invoices,
                          quotations, clients, CRM, projects, expenses, and business
                          communications from a single platform.
                        </p>

                        <p>Key features include:</p>

                        <ul>
                          <li>Built with Next.js 15 App Router and TypeScript for high performance.</li>
                          <li>Implemented Firebase Authentication with role-based access control.</li>
                          <li>Created Invoice and Quotation modules with PDF generation and download.</li>
                          <li>Developed Client, Project, CRM, and Expense Management modules.</li>
                          <li>Integrated Email and WhatsApp services for sharing invoices and quotations.</li>
                          <li>Used Firebase Firestore and Storage for secure cloud data management.</li>
                        </ul>
                      </span>
                    </div>
                  </div>
                </div>
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                  Next.js 15
                </div>

                <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                  TypeScript
                </div>

                <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                  Firebase
                </div>

                {showMoreInvoice && (
                  <>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Firestore
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Tailwind CSS
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      React Hook Form
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Zod
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      TanStack Query
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      Brevo API
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      OpenWA
                    </div>

                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit px-3 py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">
                      jsPDF
                    </div>
                  </>
                )}

                <div
                  onClick={toggleShowMoreInvoice}
                  className="cursor-pointer flex justify-center items-center rounded-[26px] px-4 py-1 text-portfolio-text-dark font-bold text-xs md:text-md"
                >
                  {showMoreInvoice ? "Show Less" : "Show More"}

                  <svg
                    aria-hidden="true"
                    focusable="false"
                    className="svg-inline--fa fa-chevron-down ml-2"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d={
                        showMoreInvoice
                          ? "M207.9 271.4L16.6 80.3c-9.3-9.4-24.5-9.4-33.8 0L.7 62.4c-9.4 9.4-9.4 24.6 0 34L207.9 327.6c9.4 9.4 24.6 9.4 34 0L447.3 96.4c9.4-9.4 9.4-24.6 0-34l-17.1-17.9c-9.3-9.4-24.5-9.4-33.8 0L207.9 271.4z"
                          : "M432.6 209.3L224 392.4 15.4 209.3c-9.5-9.2-24.7-8.9-33.9.7s-8.9 24.7.7 33.9L224 444.8l192.9-201c9.5-9.2 8.9-24.7-.7-33.9-9.6-9.6-24.8-9.9-34.4-.6z"
                      }
                    ></path>
                  </svg>
                </div>
              </div>

              <div className="flex flex-col items-center md:flex-row gap-6 md:gap-4 mt-4">
                <button
                  onClick={handleInvoiceClick}
                  type="button"
                  className="chakra-button transition duration-300 shadow-md rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-2 border-portfolio-highlighter"
                >
                  View Project Details
                </button>

                <button className="chakra-button transition duration-300 shadow-md rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-2 border-portfolio-highlighter">
                  <a
                    href="https://invoice-generation-jet.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project
                  </a>
                </button>
              </div>
            </div>

            <div className="md:h-[350px] relative md:w-5/12 rounded-[20px]">
              <div className="image-container undefined">
                <img alt="pic" src={p1} className="md:h-[350px] h-[200px] object-contain real-image relative duration-700 ease-in-out grayscale-0 blur-0 scale-100" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-portfolio-fold-bg shadow-md w-full h-fit rounded-[20px] p-4 md:p-8 flex gap-4 flex-col justify-between mb-10">
          <div className="flex gap-4 flex-col md:flex-row flex-col-reverse justify-between">
            <div className="md:min-h-[350px] md:w-1/2 text-center md:text-left">
              <h3 className="text-portfolio-highlighter text-2xl md:text-4xl font-manrope font-extrabold">Airbnb Front Clone</h3>
              <p className="text-portfolio-text-medium text-xs text-left md:text-sm font-rubik font-normal">
                <div className="html-parser">
                  <div>
                    <div className="">
                      <span className="leading-relaxed ">
                        <p>A fully functional Airbnb clone built with Next.js, featuring a modern UI, secure payments, and comprehensive booking capabilities.</p>
                        <p>Key features include:</p>
                        <ul>
                          <li>Developed using Next.js for server-side rendering and optimized performance</li>
                          <li>Styled with Tailwind CSS to create a responsive and visually appealing interface</li>
                          <li>Integrated Razorpay for secure and reliable payment processing</li>
                          <li>Implemented Redux Toolkit for efficient global state management</li>
                          <li>Utilized React Datepicker and Moment.js for precise date handling and booking logic</li>
                        </ul>
                      </span>
                    </div>
                  </div>
                </div>
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Nextjs</div>
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Tailwindcss</div>
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Razorpay</div>
                {showMoreAirbnb && (
                  <>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Redux Toolkit</div>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">React Datepicker</div>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Swiper</div>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">SWR</div>
                  </>
                )}
                <div onClick={toggleShowMoreAirbnb} className="cursor-pointer flex justify-center items-center rounded-[26px] px-4 py-1 text-portfolio-text-dark font-bold text-xs md:text-md">
                  {showMoreAirbnb ? 'Show Less' : 'Show More'}
                  <svg aria-hidden="true" focusable="false" data-prefix="far" data-icon={showMoreAirbnb ? 'chevron-up' : 'chevron-down'} className="svg-inline--fa fa-chevron-down ml-2" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                    <path fill="currentColor" d={showMoreAirbnb ? 'M207.9 271.4L16.6 80.3c-9.3-9.4-24.5-9.4-33.8 0L.7 62.4c-9.4 9.4-9.4 24.6 0 34L207.9 327.6c9.4 9.4 24.6 9.4 34 0L447.3 96.4c9.4-9.4 9.4-24.6 0-34l-17.1-17.9c-9.3-9.4-24.5-9.4-33.8 0L207.9 271.4z' : 'M432.6 209.3L224 392.4 15.4 209.3c-9.5-9.2-24.7-8.9-33.9.7s-8.9 24.7.7 33.9L224 444.8l192.9-201c9.5-9.2 8.9-24.7-.7-33.9-9.6-9.6-24.8-9.9-34.4-.6z'}></path>
                  </svg>
                </div>
              </div>
              <div className="flex flex-col items-center md:flex-row gap-6 md:gap-4 mt-4">
                <button onClick={handleClick3} type="button" className="chakra-button transition duration-300 shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-portfolio-highlighter border-2 mb-2 md:mb-0">View Project Details </button>
                <button className="chakra-button transition duration-300 shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-portfolio-highlighter border-2 mb-2 md:mb-0"><a href="https://book-nest-azure-three.vercel.app/" target='new'>View Project</a></button>
              </div>
            </div>
            <div className="md:h-[350px] relative md:w-5/12 rounded-[20px]">
              <div className="image-container undefined">
                <img alt="pic" src={p1} className="md:h-[350px] h-[200px] object-contain real-image relative duration-700 ease-in-out grayscale-0 blur-0 scale-100" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-red shadow-md w-full h-fit rounded-[20px] p-4 md:p-8 flex gap-4 flex-col justify-between mb-10">
          <div className="flex gap-4 flex-col md:flex-row flex-col-reverse justify-between">
            <div className="md:min-h-[350px] md:w-1/2 text-center md:text-left">
              <h3 className="text-portfolio-highlighter text-2xl md:text-4xl font-manrope font-extrabold">Bulkmail Project</h3>
              <p className="text-portfolio-text-dark my-2 text-sm md:text-base font-rubik font-normal">Jan 2024</p>
              <p className="text-portfolio-text-medium text-xs text-left md:text-sm font-rubik font-normal">
                <div className="html-parser">
                  <div>
                    <div className="">
                      <span className="leading-relaxed ">
                        <p>BulkMailify is a project focused on sending bulk emails efficiently and reliably, built using the MERN (MongoDB, Express.js, React.js, Node.js) stack.</p>
                        <p>During the course of this project,</p>
                        <ul>
                          <li>Developed BulkMailify using the MERN stack to handle both frontend and backend aspects</li>
                          <li>Implemented features such as dynamic email templates, recipient management, and real-time email tracking</li>
                          <li>Utilized MongoDB for database management, Express.js and Node.js for server-side logic, and React.js for building the user interface</li>
                          <li>Integrated with email APIs and utilized MERN stack's capabilities for efficient handling of bulk email sending</li>
                        </ul>
                      </span>
                    </div>
                  </div>
                </div>
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">HTML</div>
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Css</div>
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Tailwind</div>
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">React</div>
                <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Express.js</div>
                {showMore && (
                  <>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Node.js</div>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Nodemailer</div>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Vercel</div>
                    <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Deployment</div>
                    {/* Add more items here as needed */}
                  </>
                )}
                <div onClick={toggleShowMore} className="cursor-pointer flex justify-center items-center rounded-[26px] px-4 py-1 text-portfolio-text-dark font-bold text-xs md:text-md">
                  {showMore ? 'Show Less' : 'Show More'}
                  <svg aria-hidden="true" focusable="false" data-prefix="far" data-icon={showMore ? 'chevron-up' : 'chevron-down'} className="svg-inline--fa fa-chevron-down ml-2" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                    <path fill="currentColor" d={showMore ? 'M207.9 271.4L16.6 80.3c-9.3-9.4-24.5-9.4-33.8 0L.7 62.4c-9.4 9.4-9.4 24.6 0 34L207.9 327.6c9.4 9.4 24.6 9.4 34 0L447.3 96.4c9.4-9.4 9.4-24.6 0-34l-17.1-17.9c-9.3-9.4-24.5-9.4-33.8 0L207.9 271.4z' : 'M432.6 209.3L224 392.4 15.4 209.3c-9.5-9.2-24.7-8.9-33.9.7s-8.9 24.7.7 33.9L224 444.8l192.9-201c9.5-9.2 8.9-24.7-.7-33.9-9.6-9.6-24.8-9.9-34.4-.6z'}></path>
                  </svg>
                </div>
              </div>
              <div className="flex flex-col items-center md:flex-row gap-6 md:gap-4 mt-4">
                <button onClick={handleClick1} type="button" className="chakra-button transition duration-300 shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-portfolio-highlighter border-2 mb-2 md:mb-0">View Project Details </button>
                <button class="chakra-button transition duration-300 shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-portfolio-highlighter border-2 mb-2 md:mb-0 css-jxyevw"><a href="https://bulkmail-nnrlvkswy-monikas-projects-6d3e61a3.vercel.app/" target='new'>View Project</a></button>
              </div>
            </div>
            <div className="md:h-[350px] relative md:w-5/12 rounded-[20px]">
              <div className="image-container undefined">
                <img alt="pic" src={p1} className="md:h-[350px] h-[200px] object-contain real-image relative duration-700 ease-in-out grayscale-0 blur-0 scale-100" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="bg-portfolio-fold-bg shadow-md w-full h-fit rounded-[20px] p-4 md:p-8 flex gap-4 flex-col justify-between">
            <div class="flex gap-4 flex-col md:flex-row flex-col-reverse justify-between">
              <div class="md:min-h-[350px] md:w-1/2 text-center md:text-left">
                <h3 class="text-portfolio-highlighter text-2xl md:text-4xl font-manrope font-extrabold">Trip Advisor Clone(Frontend)</h3>
                <h2><a href="https://monikarajasekaran.github.io/Tripadvisor-clone/" target='new'>View Project</a></h2>
                <p class="text-portfolio-text-dark my-2 text-sm md:text-base font-rubik font-normal">Dec 2023</p>
                <p class="text-portfolio-text-medium text-xs text-left md:text-sm font-rubik font-normal">
                  <div class="html-parser">
                    <div>
                      <div class="">
                        <span class="leading-relaxed ">
                          <p>Welcome to our TripAdvisor frontend clone! Explore top-rated destinations. Plan your perfect trip with our comprehensive travel guide and user-friendly interface.
                          </p>
                          <p>During the course of this project,</p>
                          <ul>
                            <li>Developed 1 distinct web pages based on Wireframe layouts using HTML and CSS</li>
                            <li>Implemented Media Queery extensively for ensuring responsive design</li>
                            <li>&nbsp;Deployed the website to Github/Netlify</li>
                          </ul>
                        </span>
                      </div>
                    </div>
                  </div>

                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                  <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">HTML</div>
                  <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">CSS</div>
                  <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Javascript</div>
                  <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Git</div>
                  <div className="bg-portfolio-background text-portfolio-text-dark w-fit flex justify-center items-center px-2 py-1 md:px-3 md:py-2 rounded-md shadow-sm font-semibold text-xs md:text-md">Github</div>
                </div>

                <div class="flex flex-col items-center md:flex-row gap-6 md:gap-4 mt-4">
                  <button onClick={handleClick} type="button" class="chakra-button transition duration-300 shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-portfolio-highlighter border-2 mb-2 md:mb-0 css-jxyevw">View Project Details </button>
                  <button class="chakra-button transition duration-300 shadow-md border-2 rounded-full self-center font-bold p-4 md:p-8 py-5 md:py-6 min-w-[180px] text-portfolio-highlighter bg-portfolio-background border-portfolio-highlighter border-2 mb-2 md:mb-0 css-jxyevw"><a href="https://monikarajasekaran.github.io/Tripadvisor-clone/" target='new'>View Project</a></button>


                </div>







              </div>
              <div class="md:h-[350px] relative md:w-5/12 rounded-[20px]">
                <div class="image-container undefined">
                  <img alt="TripAdvisor clone preview" src={p1} class="md:h-[350px] h-[200px] object-contain real-image relative
            duration-700 ease-in-out grayscale-0 blur-0 scale-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
