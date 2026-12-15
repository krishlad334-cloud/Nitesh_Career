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

  const adminEmail = (env.ADMIN_EMAIL || 'admin@niteshmalviya.com').toLowerCase();
  const adminPassword = env.ADMIN_PASSWORD || 'Admin@123456';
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
      designation: 'Accounting & Finance Professional',
      tagline: 'Experience Builds Knowledge. Knowledge Builds Better Decisions.',
      shortIntroduction:
        'An accounting professional with approximately 13+ years of experience shaped by financial knowledge, business understanding, and continuous learning.',
      experienceYears: '13+ Years',
      profilePhotoUrl: '',
      email: 'contact@niteshmalviya.com',
      phone: '+91 00000 00000 (Demo Placeholder)',
      officeAddress: 'City / State (Update via Admin Dashboard)',
      location: 'India',
      linkedInUrl: 'https://www.linkedin.com',
      socialLinks: [
        { platform: 'LinkedIn', label: 'LinkedIn', url: 'https://www.linkedin.com', isVisible: true },
        { platform: 'Email', label: 'Email', url: 'mailto:contact@niteshmalviya.com', isVisible: true },
      ],
      verifiedStats: [
        { label: 'Years of Experience', value: '13+ Years', helperText: 'Accounting & financial operations' },
        { label: 'Core Focus', value: 'Accounting & Tax', helperText: 'Financial reporting, GST & compliance' },
        { label: 'Approach', value: 'Clarity & Ethics', helperText: 'Structured financial stewardship' },
      ],
    });
  }

  if ((await HomePageContent.countDocuments()) === 0) {
    await HomePageContent.create({
      heroHeadline: 'Experience Builds Knowledge. Knowledge Builds Better Decisions.',
      heroSubheadline:
        'An accounting professional with a journey shaped by financial knowledge, business understanding, professional experience, and continuous learning.',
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
      headline: 'Built Through Discipline, Curiosity, and Real-World Experience',
      professionalIntroduction:
        '[Demo Placeholder] Nitesh Malviya is an accounting and finance professional with approximately 13 years of hands-on experience across financial accounting, statutory compliance, taxation, and operational reporting.',
      personalBackground:
        '[Demo Placeholder] Replace with Nitesh Malviya’s verified personal background, hometown context, and early influences via the Admin Dashboard.',
      careerStartingPoint:
        '[Demo Placeholder] Describe how the career began—the first desk, first ledger, and foundational habits formed in the opening years.',
      interestInAccounting:
        '[Demo Placeholder] Share what drew you to accounting and finance: the logic of balance sheets, clarity in decision-making, and helping businesses run cleanly.',
      professionalDevelopment:
        '[Demo Placeholder] Outline how responsibilities expanded from day-to-day accounting into broader financial reporting, taxation compliance, and advisory.',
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
        '[Demo Placeholder] Share upcoming professional goals, mentorship ambitions, and areas of focus.',
      highlightedQuotes: [
        'Clean books are the foundation of peaceful business growth.',
        'Every challenge in finance is also a lesson in operational clarity.',
      ],
      contentBlocks: [
        {
          heading: 'Why Structured Financial Systems Matter',
          body: '[Demo Placeholder] Edit or expand this editorial block in Admin > About Me to reflect your specific perspective.',
        },
      ],
      importantMilestones: [
        {
          year: 'Year 1',
          title: '[Demo Placeholder] Entering the Accounting Profession',
          summary: 'Replace with your verified early milestone in the Admin Dashboard.',
        },
        {
          year: 'Year 13+',
          title: '[Demo Placeholder] Senior Accounting & Finance Practice',
          summary: 'Replace with your current verified leadership milestone.',
        },
      ],
    });
  }

  if ((await CareerTimeline.countDocuments()) === 0) {
    await CareerTimeline.insertMany([
      {
        title: '[Demo Placeholder] Foundation in Core Accounting & Bookkeeping',
        year: '2013',
        startDate: '2013',
        endDate: '2015',
        organization: 'Sample Organization (Edit in Admin)',
        designation: 'Junior Accounts Executive (Sample)',
        location: 'India',
        careerStage: 'Career Beginning',
        description:
          'Demo entry illustrating the interactive Career Journey timeline. Replace with verified career details in Admin > Career Journey.',
        responsibilities: ['Daily voucher entry and bank reconciliations (Demo)'],
        majorLearnings: ['Precision in ledger maintenance and audit trails'],
        importantDecisions: ['Committed to building deep fundamentals before advancing'],
        achievements: ['Zero-discrepancy monthly close support (Demo)'],
        isMilestone: true,
        order: 1,
        isPublished: true,
      },
      {
        title: '[Demo Placeholder] Expanding into Taxation & Financial Reporting',
        year: '2017',
        startDate: '2016',
        endDate: '2020',
        organization: 'Sample Enterprise (Edit in Admin)',
        designation: 'Senior Accountant (Sample)',
        location: 'India',
        careerStage: 'Career Growth',
        description:
          'Demo entry showing mid-career progression into GST compliance, TDS filings, and financial statement preparation.',
        responsibilities: ['Monthly GST & TDS compliance (Demo)', 'P&L and Balance Sheet preparation'],
        majorLearnings: ['Connecting operational workflows with tax accuracy'],
        importantDecisions: ['Adopted structured reconciliation checklists'],
        achievements: ['Streamlined month-end closing timelines (Demo)'],
        isMilestone: true,
        order: 2,
        isPublished: true,
      },
      {
        title: '[Demo Placeholder] Senior Financial Stewardship & Advisory',
        year: '2022–Present',
        startDate: '2021',
        endDate: 'Present',
        organization: 'Current Practice / Organization (Edit in Admin)',
        designation: 'Accounting & Finance Lead (Sample)',
        location: 'India',
        careerStage: 'Current Professional Stage',
        description:
          'Demo entry representing the current stage of ~13 years of experience. Update with verified roles and milestones.',
        responsibilities: ['Financial planning, budgeting, and compliance oversight'],
        majorLearnings: ['Balancing compliance discipline with agile business needs'],
        importantDecisions: ['Focused on mentoring and digital accounting adoption'],
        achievements: ['Long-term stewardship across multi-year audit cycles (Demo)'],
        isMilestone: true,
        order: 3,
        isPublished: true,
      },
    ]);
  }

  if ((await Education.countDocuments()) === 0) {
    await Education.insertMany([
      {
        qualificationName: '[Demo Placeholder] Bachelor of Commerce (B.Com) — Edit/Verify',
        category: 'Graduation',
        institutionName: 'University / College Name (Update in Admin)',
        boardOrUniversity: 'University Name (Sample)',
        fieldOfStudy: 'Accounting & Finance',
        startYear: '2010',
        completionYear: '2013',
        description:
          'Demo educational placeholder. Please replace with verified degree, university, and years via Admin > Education.',
        order: 1,
        isPublished: true,
      },
      {
        qualificationName: '[Demo Placeholder] Professional Accounting & Taxation Certification',
        category: 'Professional Accounting Courses',
        institutionName: 'Recognized Institute (Update in Admin)',
        boardOrUniversity: 'Certification Body (Sample)',
        fieldOfStudy: 'GST, Income Tax & Accounting Software',
        startYear: '2014',
        completionYear: '2015',
        description:
          'Demo certification record. Only verified qualifications and certificates should be published.',
        order: 2,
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
    await Experience.create({
      companyName: '[Demo Placeholder] Sample Organization Pvt. Ltd.',
      designation: 'Senior Accounting & Finance Manager (Sample)',
      employmentType: 'Full-Time',
      workLocation: 'India',
      startDate: '2020',
      endDate: '',
      isCurrent: true,
      companyDescription:
        'Demo employment record. Replace with verified company name, dates, and responsibilities in Admin > Experience.',
      responsibilities: [
        'Overseeing daily financial accounting and monthly close',
        'Managing GST, TDS, and statutory audit documentation',
        'Preparing management MIS reports and cash flow summaries',
      ],
      skillsUsed: ['Financial Accounting', 'GST', 'TDS', 'Tally', 'Microsoft Excel'],
      majorContributions: ['Standardized monthly reconciliation checklists (Demo)'],
      projectsHandled: ['Annual Audit Readiness & ERP Cleanup (Demo)'],
      achievements: ['Consistent on-time statutory filings (Demo)'],
      order: 1,
      isPublished: true,
    });
  }

  if ((await Achievement.countDocuments()) === 0) {
    await Achievement.create({
      title: '[Demo Placeholder] Multi-Year Audit & Compliance Excellence',
      category: 'Career Achievements',
      dateOrYear: '2023 (Demo)',
      description:
        'Demo achievement card. Replace with verified awards, recognitions, or milestones in Admin > Achievements.',
      relatedOrganization: 'Sample Organization (Edit in Admin)',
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
        title: '[Demo Article] Five Habits That Keep Business Accounts Audit-Ready Year-Round',
        subtitle: 'Practical habits gathered from over a decade of maintaining real-world financial records.',
        slug: 'five-habits-audit-ready-accounts-demo',
        excerpt:
          'Demo article showcasing the dynamic Blog CMS. Edit or replace this article with your own insights from Admin > Blog Management.',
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
                  text: 'This is a demo article published automatically during initial setup so you can inspect the typography, Tiptap rich-text rendering, reading time, and SEO schema. Replace or delete it anytime in the Admin Dashboard.',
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
        title: '[Demo Draft] Reflections on Transitioning from Execution to Financial Stewardship',
        subtitle: 'Draft article example (hidden from public visitors until published).',
        slug: 'reflections-financial-stewardship-draft',
        excerpt: 'Sample draft article demonstrating private draft protection.',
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
                  text: 'This draft is only visible inside the Admin Dashboard until published.',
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
      title: '[Demo Placeholder] Why Patience Matters During Complex Financial Transitions',
      dateOrYear: 'Reflection',
      category: 'Personal Growth',
      shortIntroduction:
        'Demo life lesson card. Replace with authentic personal experiences and lessons approved by Nitesh Malviya.',
      fullStory:
        '[Demo Placeholder] Use Admin > Life Lessons & Philosophy to write authentic stories covering career challenges, difficult decisions, and advice for young accounting professionals.',
      importantLesson: 'Consistency under pressure builds lasting professional trust.',
      featuredQuote: 'Shortcuts create noise; discipline creates compounding clarity.',
      order: 1,
      isPublished: true,
    });
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.create({
      personName: '[Demo Placeholder] Verified Colleague / Client Name',
      designation: 'Director / Finance Partner (Sample)',
      companyName: 'Sample Enterprise (Update in Admin)',
      content:
        'Demo testimonial demonstrating the approved-only public testimonial display. Replace with genuine client or colleague recommendations in Admin > Testimonials.',
      date: '2024',
      isFeatured: true,
      isApproved: true,
      order: 1,
    });
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.create({
      title: '[Demo Placeholder] Financial Reporting & Reconciliation Standardization',
      category: 'Accounting Systems',
      description:
        'Demo case study showing Problem Statement, Approach, Solution, and Results without exposing confidential client information.',
      organizationOrClient: 'Confidential Client (Demo)',
      problemStatement: 'Fragmented monthly spreadsheets delayed financial visibility.',
      approach: 'Mapped existing voucher workflows and introduced standardized reconciliation templates.',
      solution: 'Implemented structured monthly close checklists and ERP-aligned reporting.',
      responsibilities: ['Workflow audit', 'Template design', 'Team onboarding'],
      results: ['Clearer monthly reporting cadence (Demo)'],
      isFeatured: true,
      isPublished: true,
      order: 1,
    });
  }

  if ((await Resume.countDocuments()) === 0) {
    await Resume.create({
      title: 'Nitesh Malviya - Professional Resume',
      fileUrl: '',
      fileName: 'Nitesh-Malviya-Resume.pdf',
      summary:
        'Accounting & Finance Professional with ~13+ years of experience. Upload your official PDF resume in Admin > Resume Management or download the dynamically generated summary PDF.',
      updatedDateLabel: 'Demo Mode',
      isVisible: true,
      useGeneratedFallback: true,
    });
  }

  if ((await WebsiteSettings.countDocuments()) === 0) {
    await WebsiteSettings.create({
      siteName: 'Nitesh Malviya',
      siteTagline: 'Accounting & Finance Professional',
      stickyNavbar: true,
      showProjectsNav: true,
      footerBio:
        'Accounting and finance professional with approximately 13 years of experience across financial reporting, taxation, and business operations.',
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
      globalTitle: 'Nitesh Malviya | Accounting & Finance Professional',
      globalDescription:
        'Official personal branding and portfolio website of Nitesh Malviya — ~13+ years of experience in accounting, taxation, finance, and business operations.',
      globalKeywords: ['Nitesh Malviya', 'Accounting Professional', 'Finance', 'Taxation', 'GST'],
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
