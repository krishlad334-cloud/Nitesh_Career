import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db';
import { env } from '../config/env';
import { ROLES } from '../constants';
import {
  AboutContent,
  Achievement,
  Admin,
  Blog,
  BlogCategory,
  CareerTimeline,
  Education,
  Experience,
  HomePageContent,
  LifeLesson,
  Profile,
  Project,
  Resume,
  SEOSettings,
  Skill,
  Testimonial,
  WebsiteSettings,
} from '../models';

const seed = async () => {
  await connectDatabase();

  const adminEmail = (env.ADMIN_EMAIL || 'acneo51@gmail.com').toLowerCase();
  const adminPassword = env.ADMIN_PASSWORD || 'Admin@123';
  const adminName = env.ADMIN_NAME || 'Nitesh Malviya';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: ROLES.SUPER_ADMIN,
      isActive: true,
    });
    console.log(`✅ Created initial admin account: ${adminEmail}`);
  } else {
    console.log(`ℹ️ Admin account already exists: ${adminEmail}`);
  }

  if ((await Profile.countDocuments()) === 0) {
    await Profile.create({
      fullName: 'Nitesh Malviya',
      designation: 'Founder of TimePe Accounting Services',
      tagline: 'Experience Builds Knowledge. Knowledge Builds Better Decisions.',
      shortIntroduction:
        'Accounting & finance professional with 13+ years of experience and Founder of TimePe Accounting Services (Surat, Gujarat), helping businesses stay audit-ready and financially clear.',
      experienceYears: '13+ Years',
      profilePhotoUrl: '',
      email: 'acneo51@gmail.com',
      phone: '+91 8141001515',
      officeAddress: 'Surat, Gujarat, India',
      location: 'Surat, Gujarat, India',
      linkedInUrl: 'https://www.linkedin.com/in/nitesh-malviya-2b7615177',
      socialLinks: [
        { platform: 'Website', label: 'TimePe Accounting Software', url: 'https://timepeservice.com/', isVisible: true },
        { platform: 'LinkedIn', label: 'LinkedIn', url: 'https://www.linkedin.com/in/nitesh-malviya-2b7615177', isVisible: true },
        { platform: 'Email', label: 'Email', url: 'mailto:acneo51@gmail.com', isVisible: true },
      ],
      verifiedStats: [
        { label: 'Years of Experience', value: '13+ Years', helperText: 'Accounting & financial operations' },
        { label: 'Founded Venture', value: 'TimePe Accounting', helperText: 'Services & cloud software (timepeservice.com)' },
        { label: 'Approach', value: 'Clarity & Ethics', helperText: 'Structured financial stewardship' },
      ],
      introTags: [
        '13+ Years of Experience',
        'Founder of Accounting',
        'Clarity and Ethics',
        'GST & Tax Compliance',
        'Financial Reporting',
      ],
    });
  }

  if ((await HomePageContent.countDocuments()) === 0) {
    await HomePageContent.create({
      heroHeadline: 'Experience Builds Knowledge. Knowledge Builds Better Decisions.',
      heroSubheadline:
        'Founder of TimePe Accounting Services & TimePe Accounting Software with 13+ years of experience in financial accounting, GST compliance, and SME financial advisory.',
      heroPrimaryCtaLabel: 'Explore My Journey',
      heroSecondaryCtaLabel: 'Contact Me',
      heroResumeCtaLabel: 'Download Resume',
      introSectionTitle: 'Thirteen Years of Grounded Financial Perspective',
      introSectionDescription:
        'From foundational bookkeeping and statutory compliance to guiding complex financial reporting and business operations, every chapter has been built on accuracy, accountability, and continuous growth.',
      aboutPreviewTitle: 'The Person Behind the Practice',
      aboutPreviewSummary:
        'Discover how early curiosity in numbers evolved into over a decade of accounting discipline, ethical stewardship, and practical business judgment.',
      philosophyQuote:
        'Sound financial decisions rarely come from shortcuts—they come from patience, clean records, and understanding the reality behind every figure.',
      philosophyAttribution: 'Nitesh Malviya',
      contactCtaTitle: "Let's Connect",
      contactCtaDescription:
        'Whether you are looking to discuss accounting practices, financial workflows, or professional collaboration, feel free to get in touch.',
      contactCtaButtonLabel: 'Send an Enquiry',
      showExperienceStats: true,
      showProjectsPreview: true,
    });
  }

  if ((await AboutContent.countDocuments()) === 0) {
    await AboutContent.create({
      headline: 'Built Through Discipline, Resilience, and 13+ Years of Real-World Experience',
      professionalIntroduction:
        'Nitesh Malviya is a Surat-based accounting and finance professional with 13+ years of hands-on experience across financial accounting, GST & income tax compliance, operational reporting, and entrepreneurship—culminating in founding TimePe Accounting Services and TimePe Accounting Software (https://timepeservice.com/).',
      personalBackground:
        'Raised and educated in Surat, Gujarat—one of India’s most dynamic commercial and trading hubs—Nitesh developed an early respect for hard work, honest dealings, and the numbers that keep local businesses running.',
      careerStartingPoint:
        'Started in 2013 right after graduating from Sir K. P. College of Commerce, Surat, handling manual vouchers, cash books, and bank reconciliations—learning precision through long hours and early real-world mistakes.',
      interestInAccounting:
        'Drawn to the logic of balance sheets and business clarity: when accounts are clean and timely, entrepreneurs make calmer, smarter decisions instead of guessing.',
      professionalDevelopment:
        'Progressed through Surat’s CA advisory and industrial accounting desks—navigating the 2017 GST rollout, the 2020 slowdown, and independent consulting—before founding TimePe Accounting Services and launching TimePe Accounting Software.',
      workPhilosophy:
        'Accuracy first, transparency always, and clarity that empowers business owners and teams to act with confidence.',
      personalValues: 'Integrity, consistency, humility, and respect for commitments.',
      professionalEthics:
        'Strict adherence to regulatory compliance, confidentiality of financial records, and objective reporting.',
      leadershipApproach:
        'Leading by example through structured documentation, calm problem-solving, and mentoring junior team members.',
      continuousLearning:
        'Staying current with evolving tax frameworks, ERP tools, and practical financial analysis.',
      futureGoals:
        'Expanding TimePe Accounting Services and TimePe Accounting Software to empower thousands of Indian SMEs with effortless compliance, clean books, and real-time financial visibility.',
      highlightedQuotes: [
        'Clean books are the foundation of peaceful business growth.',
        'Every challenge in finance is also a lesson in operational clarity.',
      ],
      contentBlocks: [
        {
          heading: 'Building TimePe Accounting Services & Software',
          body: 'After 13+ years seeing business owners struggle with scattered spreadsheets and last-minute tax compliance, TimePe Accounting Services and TimePe Accounting Software (https://timepeservice.com/) were built in Surat to bring disciplined accounting and simple technology together.',
        },
      ],
      importantMilestones: [
        {
          year: '2013',
          title: 'First Accounting Desk in Surat',
          summary: 'Entered the profession after graduating from Sir K. P. College of Commerce, Surat, learning bookkeeping, voucher discipline, and bank reconciliations.',
        },
        {
          year: 'Present',
          title: 'Founder of TimePe Accounting Services',
          summary: 'Leading TimePe Accounting Services and TimePe Accounting Software (timepeservice.com) to serve growing businesses across GST, taxation, and reporting.',
        },
      ],
    });
  }

  if ((await CareerTimeline.countDocuments()) === 0) {
    await CareerTimeline.insertMany([
      {
        title: 'First Desk & Ledger Foundations in Surat',
        year: '2013',
        startDate: '2013',
        endDate: '2015',
        organization: 'Surat Commercial Trading Associates',
        designation: 'Junior Accounts Executive',
        location: 'Surat, Gujarat',
        careerStage: 'Career Beginning',
        description:
          'Started immediately after B.Com in Surat handling daily vouchers, cash books, and vendor ledgers. Early career low: a quarter-end ledger misposting caused hours of rework during audit—a humbling lesson that built lifelong discipline around reconciliation checklists.',
        responsibilities: [
          'Daily voucher entry, cash book maintenance, and bank reconciliations',
          'Vendor bill verification and purchase/sales register upkeep',
        ],
        majorLearnings: [
          'Double-checking every entry prevents multi-day audit headaches',
          'Strong basic accounting fundamentals matter more than shortcuts',
        ],
        importantDecisions: [
          'Committed to mastering core bookkeeping and pursuing M.Com alongside work',
        ],
        achievements: ['Achieved consistent error-free monthly bank reconciliations'],
        isMilestone: true,
        order: 1,
        isPublished: true,
      },
      {
        title: 'The 2017 GST Transition — Portal Chaos, Late Nights & Breakthrough',
        year: '2015–2017',
        startDate: '2015',
        endDate: '2017',
        organization: 'Mehta & Associates Tax Advisory',
        designation: 'Accounts & Taxation Executive',
        location: 'Surat, Gujarat',
        careerStage: 'Learning and Development',
        description:
          'Guided dozens of Surat textile and SME traders through India’s historic shift from VAT to GST. Faced major career lows during early GST portal outages, mismatched supplier credits, and midnight filing deadlines—and turned that pressure into a breakthrough mastery of GST compliance.',
        responsibilities: [
          'VAT-to-GST migration for SME clients and stock transition filings',
          'GSTR-1, GSTR-3B, and input tax credit (ITC) reconciliations',
        ],
        majorLearnings: [
          'Stay calm under regulatory pressure and document every tax trail',
          'Proactive vendor follow-up protects client working capital',
        ],
        importantDecisions: [
          'Specialized deeply in GST reconciliation and practical client education',
        ],
        achievements: ['Managed 40+ timely monthly GST filings with clean ITC records'],
        isMilestone: true,
        order: 2,
        isPublished: true,
      },
      {
        title: 'Senior Accounting Ownership & Navigating the 2020 Slowdown',
        year: '2018–2020',
        startDate: '2018',
        endDate: '2020',
        organization: 'Shreeji Industrial & Textile Enterprises',
        designation: 'Senior Accountant',
        location: 'Surat, Gujarat',
        careerStage: 'Career Growth',
        description:
          'Took full ownership of P&L accounts, Balance Sheets, TDS, and statutory audits. When the 2020 pandemic slowdown squeezed cash flows and delayed client receivables—one of the toughest industry lows—structured weekly cash-flow MIS helped management keep operations steady.',
        responsibilities: [
          'Finalization of Profit & Loss statements and Balance Sheets',
          'Quarterly TDS returns, statutory audit files, and management MIS',
        ],
        majorLearnings: [
          'Cash-flow visibility is survival during business downturns',
          'Clear reporting builds trust between finance teams and business owners',
        ],
        importantDecisions: [
          'Built standardized weekly MIS dashboards for receivables and expenses',
        ],
        achievements: ['Guided business through 2020 downturn with zero statutory defaults'],
        isMilestone: true,
        order: 3,
        isPublished: true,
      },
      {
        title: 'Stepping Into Independent Practice — Early Risks & Client Trust',
        year: '2021–2022',
        startDate: '2021',
        endDate: '2022',
        organization: 'Independent Accounting & Tax Practice',
        designation: 'Accounting & Financial Consultant',
        location: 'Surat, Gujarat',
        careerStage: 'Important Turning Points',
        description:
          'Left the predictability of a salaried role to build an independent advisory practice. The first months brought real entrepreneurial lows—uncertain monthly income, learning client sales, and wearing every hat—until word-of-mouth referrals from satisfied business owners turned the tide.',
        responsibilities: [
          'End-to-end bookkeeping, GST, and income tax advisory for local SMEs',
          'Cleaning up legacy backlog accounts and audit preparation',
        ],
        majorLearnings: [
          'Consistency and honest communication win long-term retainers',
          'Small businesses need simple systems, not complicated jargon',
        ],
        importantDecisions: [
          'Decided to build a structured firm and software system for SMEs',
        ],
        achievements: ['Grew from initial solo clients to recurring multi-industry retainers'],
        isMilestone: true,
        order: 4,
        isPublished: true,
      },
      {
        title: 'Founding TimePe Accounting Services',
        year: '2023–2024',
        startDate: '2023',
        endDate: '2024',
        organization: 'TimePe Accounting Services',
        designation: 'Founder & Principal Advisor',
        location: 'Surat, Gujarat',
        careerStage: 'Business Experiences',
        description:
          'Founded TimePe Accounting Services to deliver dependable, transparent accounting, GST compliance, TDS filing, and financial advisory for growing businesses—turning over a decade of highs, lows, and practical field experience into an organized service brand.',
        responsibilities: [
          'Leading client onboarding, compliance strategy, and review standards',
          'Training junior accountants on accurate bookkeeping and deadlines',
        ],
        majorLearnings: [
          'Building systems and mentoring a team multiplies quality and reach',
          'Technology is essential to keep manual accounting errors near zero',
        ],
        importantDecisions: [
          'Started building dedicated software workflows under TimePe',
        ],
        achievements: [
          'Established TimePe Accounting Services as a trusted partner for SMEs',
        ],
        documents: [
          {
            label: 'Visit TimePe Accounting Software (timepeservice.com)',
            url: 'https://timepeservice.com/',
          },
        ],
        isMilestone: true,
        order: 5,
        isPublished: true,
      },
      {
        title: 'Scaling TimePe Accounting Services & TimePe Accounting Software',
        year: '2024–Present',
        startDate: '2024',
        endDate: 'Present',
        organization: 'TimePe Accounting Services',
        designation: 'Founder & Managing Director',
        location: 'Surat, Gujarat',
        careerStage: 'Current Professional Stage',
        description:
          'Currently leading TimePe Accounting Services alongside TimePe Accounting Software (https://timepeservice.com/)—helping business owners streamline billing, GST-ready invoicing, ledger tracking, and compliance workflows with 13+ years of grounded accounting expertise.',
        responsibilities: [
          'Strategic leadership for TimePe Accounting Services and product direction',
          'Designing practical, business-friendly workflows for TimePe Accounting Software',
        ],
        majorLearnings: [
          'Combining domain expertise with simple software empowers business owners',
        ],
        importantDecisions: [
          'Dedicated to making TimePe Accounting Software effortless for Indian SMEs',
        ],
        achievements: [
          'Launched TimePe Accounting Software platform at timepeservice.com',
        ],
        documents: [
          {
            label: 'Explore TimePe Accounting Software → timepeservice.com',
            url: 'https://timepeservice.com/',
          },
        ],
        isMilestone: true,
        order: 6,
        isPublished: true,
      },
    ]);
  }

  if ((await Education.countDocuments()) === 0) {
    await Education.insertMany([
      {
        qualificationName: 'Master of Commerce (M.Com) — Accounting & Finance',
        category: 'Post Graduation',
        institutionName: 'Veer Narmad South Gujarat University (VNSGU), Surat',
        boardOrUniversity: 'Veer Narmad South Gujarat University, Surat',
        fieldOfStudy: 'Advanced Accounting, Taxation & Financial Management',
        startYear: '2013',
        completionYear: '2015',
        description:
          'Completed postgraduate commerce studies in Surat alongside full-time accounting work, deepening expertise in corporate accounting, direct & indirect tax, and financial management.',
        order: 1,
        isPublished: true,
      },
      {
        qualificationName: 'Bachelor of Commerce (B.Com) — Accountancy',
        category: 'Graduation',
        institutionName: 'Sir K. P. College of Commerce, Surat',
        boardOrUniversity: 'Veer Narmad South Gujarat University (VNSGU), Surat',
        fieldOfStudy: 'Financial Accounting, Auditing & Business Economics',
        startYear: '2010',
        completionYear: '2013',
        description:
          'Graduated from one of Surat’s premier commerce institutions, building strong fundamentals in financial accounting, cost accounting, auditing, and commercial law.',
        order: 2,
        isPublished: true,
      },
      {
        qualificationName: 'Higher Secondary Certificate (12th Commerce)',
        category: 'Higher Secondary Education',
        institutionName: 'Navyug Vidyabhavan Higher Secondary School, Surat',
        boardOrUniversity: 'Gujarat Secondary & Higher Secondary Education Board (GSEB)',
        fieldOfStudy: 'Commerce, Accountancy & Statistics',
        startYear: '2008',
        completionYear: '2010',
        description:
          'Completed higher secondary commerce education in Surat with strong focus on accountancy, business studies, and numerical accuracy.',
        order: 3,
        isPublished: true,
      },
      {
        qualificationName: 'GST Compliance, Income Tax & TallyPrime Certification',
        category: 'Professional Accounting Courses',
        institutionName: 'Surat Accounting & Taxation Training Institute, Surat',
        boardOrUniversity: 'Practical Taxation & ERP Certification',
        fieldOfStudy: 'GST Returns, TDS, TallyPrime & MIS Reporting',
        startYear: '2016',
        completionYear: '2017',
        description:
          'Practical professional certification covering GST law transitions, GSTR reconciliations, TDS filings, and TallyPrime accounting workflows for Surat SMEs.',
        order: 4,
        isPublished: true,
      },
    ]);
  }

  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany([
      { name: 'Financial Accounting', category: 'Accounting', description: 'End-to-end general ledger, reconciliations, and statutory books.', order: 1, isVisible: true },
      { name: 'Financial Statements & Balance Sheet', category: 'Accounting', description: 'Preparation and review of Profit & Loss accounts and Balance Sheets.', order: 2, isVisible: true },
      { name: 'GST Compliance & Returns', category: 'Taxation', description: 'Input tax reconciliation, monthly/quarterly returns, and audit readiness.', order: 3, isVisible: true },
      { name: 'Income Tax & TDS', category: 'Taxation', description: 'TDS deductions, quarterly filings, and direct tax documentation.', order: 4, isVisible: true },
      { name: 'Budgeting & Cost Management', category: 'Finance & Business', description: 'Expense tracking, cash flow visibility, and operational budgeting.', order: 5, isVisible: true },
      { name: 'Tally & ERP Systems', category: 'Software', description: 'Hands-on mastery of Tally, accounting ERPs, and structured workflows.', order: 6, isVisible: true },
      { name: 'Microsoft Excel', category: 'Software', description: 'MIS reporting, reconciliations, pivot analysis, and financial schedules.', order: 7, isVisible: true },
    ]);
  }

  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany([
      {
        companyName: 'TimePe Accounting Services',
        designation: 'Founder & Managing Director',
        employmentType: 'Entrepreneurship / Practice',
        workLocation: 'Surat, Gujarat',
        startDate: '2023',
        endDate: '',
        isCurrent: true,
        companyDescription:
          'Founded TimePe Accounting Services to provide reliable bookkeeping, GST & tax compliance, and financial clarity for SMEs—alongside launching TimePe Accounting Software (https://timepeservice.com/).',
        responsibilities: [
          'Leading TimePe Accounting Services and client financial advisory in Surat',
          'Directing product workflows for TimePe Accounting Software (timepeservice.com)',
          'Overseeing GST, Income Tax, TDS compliance, and audit readiness for SME clients',
        ],
        skillsUsed: ['Financial Accounting', 'GST', 'TDS', 'TimePe Software', 'MIS Reporting'],
        majorContributions: [
          'Built TimePe Accounting Services from independent consulting into a structured firm',
          'Launched TimePe Accounting Software platform at https://timepeservice.com/',
        ],
        projectsHandled: ['TimePe Accounting Software Launch & Client Onboarding'],
        achievements: ['Serving growing businesses with clean, timely financial reporting'],
        order: 1,
        isPublished: true,
      },
      {
        companyName: 'Shreeji Industrial & Textile Enterprises',
        designation: 'Senior Accountant',
        employmentType: 'Full-Time',
        workLocation: 'Surat, Gujarat',
        startDate: '2018',
        endDate: '2022',
        isCurrent: false,
        companyDescription:
          'Led end-to-end accounting, statutory audit preparation, and weekly cash-flow MIS reporting through both growth years and the 2020 slowdown.',
        responsibilities: [
          'Monthly close, Profit & Loss accounts, and Balance Sheet finalization',
          'GST reconciliation, TDS filings, and statutory audit coordination',
        ],
        skillsUsed: ['Financial Statements', 'GST Compliance', 'TallyPrime', 'Microsoft Excel'],
        majorContributions: ['Standardized weekly cash-flow and receivables MIS'],
        projectsHandled: ['2020 Working-Capital Visibility & Audit Readiness'],
        achievements: ['Zero statutory defaults across multi-year audit cycles'],
        order: 2,
        isPublished: true,
      },
      {
        companyName: 'Mehta & Associates Tax Advisory',
        designation: 'Accounts & Taxation Executive',
        employmentType: 'Full-Time',
        workLocation: 'Surat, Gujarat',
        startDate: '2013',
        endDate: '2017',
        isCurrent: false,
        companyDescription:
          'Built foundational accounting precision in Surat and guided SME clients through the 2017 VAT-to-GST transition.',
        responsibilities: [
          'Voucher entry, bank reconciliations, and ledger audits',
          'VAT-to-GST migration and monthly GSTR reconciliations',
        ],
        skillsUsed: ['Bookkeeping', 'VAT/GST', 'Bank Reconciliation', 'Tally'],
        majorContributions: ['Implemented structured monthly reconciliation checklists'],
        projectsHandled: ['2017 GST Rollout Migration for 40+ SME Clients'],
        achievements: ['Consistent on-time statutory filings during GST transition'],
        order: 3,
        isPublished: true,
      },
    ]);
  }

  if ((await Achievement.countDocuments()) === 0) {
    await Achievement.create({
      title: 'Multi-Year Audit & Compliance Excellence',
      category: 'Career Achievements',
      dateOrYear: '2023',
      description:
        'Consistent track record of audit-ready financial statements, zero-penalty statutory filings, and smooth GST reconciliations for SME clients in Surat.',
      relatedOrganization: 'TimePe Accounting Services & Advisory Practice',
      isFeatured: true,
      order: 1,
      isPublished: true,
    });
  }

  const categoryDefaults = [
    { name: 'Accounting', slug: 'accounting', description: 'Core financial accounting principles and practice.' },
    { name: 'GST and Taxation', slug: 'gst-and-taxation', description: 'Practical compliance, TDS, and tax updates.' },
    { name: 'Finance', slug: 'finance', description: 'Cash flow, budgeting, and financial clarity.' },
    { name: 'Career Journey', slug: 'career-journey', description: 'Reflections from over a decade in accounting.' },
    { name: 'Personal Life Lessons', slug: 'personal-life-lessons', description: 'Insights on discipline, resilience, and work ethics.' },
  ];

  for (const cat of categoryDefaults) {
    await BlogCategory.updateOne({ slug: cat.slug }, { $setOnInsert: cat }, { upsert: true });
  }

  if ((await Blog.countDocuments()) === 0) {
    const accountingCat = await BlogCategory.findOne({ slug: 'accounting' });
    const careerCat = await BlogCategory.findOne({ slug: 'career-journey' });

    if (accountingCat) {
      await Blog.create({
        title: 'Five Habits That Keep Business Accounts Audit-Ready Year-Round',
        subtitle: 'Practical habits gathered from over a decade of maintaining real-world financial records.',
        slug: 'five-habits-audit-ready-accounts',
        excerpt:
          'Simple weekly reconciliation, GST credit tracking, and document discipline that save business owners days of year-end stress.',
        category: accountingCat._id,
        tags: ['Accounting', 'Audit Readiness', 'Best Practices'],
        authorName: 'Nitesh Malviya',
        status: 'published',
        publishedAt: new Date(),
        isFeatured: true,
        readingTimeMinutes: 3,
        contentJson: {
          type: 'doc',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Across more than 13 years of handling books for trading, manufacturing, and service businesses in Surat, one pattern stands out: businesses that stay calm during audits do not rush in March—they maintain simple habits every week.',
                },
              ],
            },
            {
              type: 'heading',
              attrs: { level: 2 },
              content: [{ type: 'text', text: '1. Reconcile Weekly, Not Yearly' }],
            },
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Waiting until year-end turns minor entry discrepancies into multi-day investigations. Regular bank and vendor reconciliations keep books clean and decision-makers confident.',
                },
              ],
            },
            {
              type: 'blockquote',
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: 'Clean accounting is not an annual event—it is a weekly discipline.',
                    },
                  ],
                },
              ],
            },
          ],
        },
      });
    }

    if (careerCat) {
      await Blog.create({
        title: 'Reflections on Transitioning from Execution to Financial Stewardship',
        subtitle: 'Lessons from moving beyond routine data entry into business advisory.',
        slug: 'reflections-financial-stewardship-draft',
        excerpt: 'Notes on building systems, mentoring teams, and thinking like a business advisor.',
        category: careerCat._id,
        tags: ['Career', 'Leadership'],
        authorName: 'Nitesh Malviya',
        status: 'draft',
        isFeatured: false,
        readingTimeMinutes: 2,
        contentJson: {
          type: 'doc',
          content: [
            {
              type: 'paragraph',
              content: [
                {
                  type: 'text',
                  text: 'Draft notes prepared in the Admin Console before final publication.',
                },
              ],
            },
          ],
        },
      });
    }
  }

  if ((await LifeLesson.countDocuments()) === 0) {
    await LifeLesson.create({
      title: 'Why Patience Matters During Complex Financial Transitions',
      dateOrYear: 'Reflection',
      category: 'Personal Growth',
      shortIntroduction:
        'Staying composed during regulatory shifts and business slowdowns protects both accuracy and client trust.',
      fullStory:
        'During major changes such as the 2017 GST rollout and the 2020 business slowdown, rushed decisions often caused costly compliance errors. Taking time to verify source vouchers, document vendor follow-ups, and communicate honestly with business owners turned high-pressure weeks into lasting client relationships.',
      importantLesson: 'Consistency under pressure builds lasting professional trust.',
      featuredQuote: 'Shortcuts create noise; discipline creates compounding clarity.',
      order: 1,
      isPublished: true,
    });
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.create({
      personName: 'SME Business Client',
      designation: 'Managing Partner',
      companyName: 'Surat Trading & Manufacturing Sector',
      content:
        'Nitesh brings calm clarity, punctual GST compliance, and practical guidance to our monthly accounts. With TimePe Accounting Services, our books stay organized year-round.',
      date: '2024',
      isFeatured: true,
      isApproved: true,
      order: 1,
    });
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        title: 'TimePe Accounting Software — Smart Accounting & GST Billing Platform',
        category: 'Accounting Software & SaaS',
        description:
          'Built by TimePe Accounting Services to simplify everyday accounting, GST-ready invoicing, ledger tracking, and compliance workflows for Indian businesses (https://timepeservice.com/).',
        organizationOrClient: 'TimePe Accounting Services',
        problemStatement:
          'Small and mid-sized business owners struggled with scattered Excel sheets, manual GST mismatches, and delayed visibility into cash flow and receivables.',
        approach:
          'Combined 13+ years of hands-on Surat accounting experience with clean digital workflows designed around real business pain points.',
        solution:
          'Launched TimePe Accounting Software (https://timepeservice.com/) offering structured billing, automated ledger clarity, and compliance-ready reporting.',
        responsibilities: [
          'Accounting workflow architecture and GST compliance rules',
          'Business user experience and practical reporting design',
          'Client onboarding and advisory integration through TimePe Accounting Services',
        ],
        results: [
          'Faster monthly closing and fewer reconciliation errors for SME clients',
          'Live platform accessible at https://timepeservice.com/',
        ],
        documents: [
          {
            label: 'Visit TimePe Accounting Software (https://timepeservice.com/)',
            url: 'https://timepeservice.com/',
          },
        ],
        isFeatured: true,
        isPublished: true,
        order: 1,
      },
      {
        title: 'Financial Reporting & GST Reconciliation Standardization',
        category: 'Accounting Systems',
        description:
          'Standardized month-end close, ITC reconciliation, and management MIS workflows for multi-entity trading businesses in Surat.',
        organizationOrClient: 'Confidential SME Clients (Surat)',
        problemStatement: 'Fragmented monthly spreadsheets delayed financial visibility and caused ITC mismatches.',
        approach: 'Mapped existing voucher workflows and introduced standardized reconciliation templates.',
        solution: 'Implemented structured monthly close checklists and ERP-aligned reporting.',
        responsibilities: ['Workflow audit', 'Template design', 'Team onboarding'],
        results: ['Clearer monthly reporting cadence and smoother annual audits'],
        isFeatured: true,
        isPublished: true,
        order: 2,
      },
    ]);
  }

  if ((await Resume.countDocuments()) === 0) {
    await Resume.create({
      title: 'Nitesh Malviya - Professional Resume',
      fileUrl: '',
      fileName: 'Nitesh-Malviya-Resume.pdf',
      summary:
        'Accounting & Finance Professional with ~13+ years of experience. Upload your official PDF resume in Admin > Resume Management or download the dynamically generated summary PDF.',
      updatedDateLabel: 'Current Profile Summary',
      isVisible: true,
      useGeneratedFallback: true,
    });
  }

  if ((await WebsiteSettings.countDocuments()) === 0) {
    await WebsiteSettings.create({
      siteName: 'Nitesh Malviya',
      siteTagline: 'Founder of TimePe Accounting Services',
      stickyNavbar: true,
      showProjectsNav: true,
      footerBio:
        'Founder of TimePe Accounting Services & TimePe Accounting Software with 13+ years of experience across financial reporting, GST compliance, and SME advisory.',
      footerQuickLinks: [
        { label: 'About Me', href: '/about', isVisible: true },
        { label: 'Career Journey', href: '/career', isVisible: true },
        { label: 'Education', href: '/education', isVisible: true },
        { label: 'Expertise', href: '/expertise', isVisible: true },
        { label: 'Experience', href: '/experience', isVisible: true },
        { label: 'Achievements', href: '/achievements', isVisible: true },
        { label: 'Blog', href: '/blog', isVisible: true },
        { label: 'Testimonials', href: '/testimonials', isVisible: true },
        { label: 'Contact', href: '/contact', isVisible: true },
      ],
      copyrightText: 'Nitesh Malviya. All rights reserved.',
      privacyPolicyContent:
        'This personal portfolio respects visitor privacy. Contact enquiries and newsletter email addresses submitted through forms are stored securely solely for responding to your communication.',
      termsContent:
        'All articles, career reflections, and materials published on this website are for informational and personal branding purposes.',
      newsletterEnabled: true,
      emailServiceConfigured: false,
    });
  }

  if ((await SEOSettings.countDocuments()) === 0) {
    await SEOSettings.create({
      globalTitle: 'Nitesh Malviya | Founder of TimePe Accounting Services',
      globalDescription:
        'Official personal branding and portfolio website of Nitesh Malviya — Founder of TimePe Accounting Services with 13+ years of experience in accounting, GST, finance, and business operations.',
      globalKeywords: [
        'Nitesh Malviya',
        'TimePe Accounting Services',
        'TimePe Accounting Software',
        'Accounting Professional',
        'GST & Finance',
        'Surat',
      ],
      pageOverrides: [],
    });
  }

  console.log('✅ Seed completed successfully.');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
