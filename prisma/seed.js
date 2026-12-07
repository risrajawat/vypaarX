const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const AURA_DEMO_EMAIL = 'aura-demo@demo.vyparx.local';
const AURA_DEMO_PASSWORD = process.env.AURA_DEMO_PASSWORD || 'AuraDemo@2026';

/**
 * Idempotently seeds or refreshes ONLY the Aura Law Services illustrative demo workspace.
 * Does not touch other businesses or real client accounts.
 */
async function seedAuraDemoWorkspace(adminUser, teamUser) {
  const auraPasswordHash = await bcrypt.hash(AURA_DEMO_PASSWORD, 10);

  // Remove any prior Aura demo user/business cleanly so repeated runs never create duplicates
  const existingAuraUser = await prisma.user.findUnique({
    where: { email: AURA_DEMO_EMAIL },
    include: { business: true },
  });

  if (existingAuraUser) {
    await prisma.activityLog.deleteMany({
      where: {
        OR: [
          { userId: existingAuraUser.id },
          ...(existingAuraUser.business ? [{ businessId: existingAuraUser.business.id }] : []),
        ],
      },
    });
    await prisma.user.delete({ where: { id: existingAuraUser.id } });
  }

  const auraUser = await prisma.user.create({
    data: {
      email: AURA_DEMO_EMAIL,
      passwordHash: auraPasswordHash,
      name: 'Aura Law Services — Demo Workspace',
      phone: null,
      role: 'CLIENT',
    },
  });

  const auraBusiness = await prisma.business.create({
    data: {
      ownerId: auraUser.id,
      name: 'Aura Law Services',
      category: 'Legal Services',
      description:
        'Illustrative demo workspace for Aura Law Services (Legal Services). Demonstrates VyparX digital presence, online discovery, and client workspace workflows for a prospective legal practice.',
      city: 'Not specified',
      state: 'India',
      country: 'India',
      phone: null,
      email: null,
      website: null,
      instagram: null,
      facebook: null,
      linkedin: 'https://www.linkedin.com/in/adv-sidhant-malik-0117051a7/',
      goals: JSON.stringify([
        'Establish credible digital presence for legal practice',
        'Improve search visibility and online discovery',
        'Structure client consultation inquiry workflows',
        'Publish clear, compliant practice information',
      ]),
      discoveryMethods: JSON.stringify([
        'Professional referrals',
        'LinkedIn professional network',
      ]),
      customerStatus: 'PROSPECT',
      isDemoWorkspace: true,
      growthStage: 'DIGITAL_FOUNDATION',
      digitalReadinessScore: 58,
    },
  });

  // Prospect Lead entry so Aura remains visible as a PROSPECT in Admin CRM
  await prisma.lead.create({
    data: {
      businessId: auraBusiness.id,
      ownerId: auraUser.id,
      status: 'CONTACTED',
      source: 'DEMO_WORKSPACE',
      score: 58,
      notes:
        'PROSPECT — Illustrative Demo Workspace created with permission for demonstration. Not a confirmed paying client; no actual work delivered.',
    },
  });

  // Growth Roadmap + 6 Stages
  const auraRoadmap = await prisma.roadmap.create({
    data: {
      businessId: auraBusiness.id,
      title: 'Aura Law Services — Illustrative Growth Roadmap (Demo)',
      description:
        'Simulated 6-stage growth roadmap illustrating potential digital presence and online discovery phases. Demo content only.',
    },
  });

  const auraStages = [
    {
      title: 'Stage 1: Business Discovery & Positioning',
      description:
        'Illustrative: Clarify practice areas, informational positioning, and digital consultation goals.',
      order: 1,
      status: 'COMPLETED',
      priority: 'HIGH',
      recommendedServices: JSON.stringify(['Practice Discovery Workshop', 'Digital Readiness Review']),
      estimatedWeeks: 1,
    },
    {
      title: 'Stage 2: Digital Identity & Branding',
      description:
        'Illustrative: Establish a dignified visual system, typography, and brand consistency.',
      order: 2,
      status: 'COMPLETED',
      priority: 'HIGH',
      recommendedServices: JSON.stringify(['Visual Identity System', 'Brand Guidelines']),
      estimatedWeeks: 2,
    },
    {
      title: 'Stage 3: Website Strategy & Architecture',
      description:
        'Illustrative: Structure practice-area overview pages, professional profile links, and inquiry flows.',
      order: 3,
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      recommendedServices: JSON.stringify(['Website Information Architecture', 'UX Wireframes']),
      estimatedWeeks: 2,
    },
    {
      title: 'Stage 4: Website Development & Launch',
      description:
        'Illustrative: Build a fast, accessible, responsive website with clear consultation intake.',
      order: 4,
      status: 'AVAILABLE',
      priority: 'HIGH',
      recommendedServices: JSON.stringify(['Responsive Website Build', 'Accessibility QA']),
      estimatedWeeks: 3,
    },
    {
      title: 'Stage 5: Search Visibility & SEO',
      description:
        'Illustrative: Align informational pages with search intent, structured metadata, and local discovery.',
      order: 5,
      status: 'LOCKED',
      priority: 'MEDIUM',
      recommendedServices: JSON.stringify(['Search Visibility & SEO', 'Schema Markup']),
      estimatedWeeks: 4,
    },
    {
      title: 'Stage 6: Launch Readiness & Ongoing Growth',
      description:
        'Illustrative: Pre-launch verification, reporting cadence, and sustainable digital insights.',
      order: 6,
      status: 'LOCKED',
      priority: 'LOW',
      recommendedServices: JSON.stringify(['Launch QA Checklist', 'Monthly Readiness Reporting']),
      estimatedWeeks: 4,
    },
  ];

  for (const stage of auraStages) {
    await prisma.roadmapStage.create({
      data: {
        roadmapId: auraRoadmap.id,
        ...stage,
      },
    });
  }

  // Simulated Digital Growth Project
  const auraProject = await prisma.project.create({
    data: {
      businessId: auraBusiness.id,
      name: 'Digital Presence & Online Discovery — Demo Project',
      description:
        'Illustrative demo project showing how VyparX structures branding, website strategy, and search visibility milestones. Simulated data — does not represent completed work for Aura Law Services.',
      status: 'IN_PROGRESS',
      progress: 40,
      startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    },
  });

  // 6 Project Milestones
  const auraMilestones = [
    {
      title: 'Business Discovery',
      description: 'Illustrative: Practice focus mapping, audience clarity, and digital discovery baseline.',
      order: 1,
      status: 'COMPLETED',
    },
    {
      title: 'Digital Identity & Branding',
      description: 'Illustrative: Editorial typography, neutral color system, and visual identity guidelines.',
      order: 2,
      status: 'COMPLETED',
    },
    {
      title: 'Website Strategy',
      description: 'Illustrative: Page structure, practice overview UX, and structured consultation inquiry flow.',
      order: 3,
      status: 'IN_PROGRESS',
    },
    {
      title: 'Website Development',
      description: 'Illustrative: Responsive frontend implementation, speed optimization, and mobile usability.',
      order: 4,
      status: 'AVAILABLE',
    },
    {
      title: 'Search Visibility & SEO',
      description: 'Illustrative: Practice-area search alignment, technical metadata, and local discovery setup.',
      order: 5,
      status: 'LOCKED',
    },
    {
      title: 'Launch Readiness',
      description: 'Illustrative: Cross-device QA, compliance review, and production launch checklist.',
      order: 6,
      status: 'LOCKED',
    },
  ];

  for (const milestone of auraMilestones) {
    await prisma.milestone.create({
      data: {
        projectId: auraProject.id,
        ...milestone,
      },
    });
  }

  // Client-visible tasks AND internal non-visible tasks
  await prisma.task.createMany({
    data: [
      {
        projectId: auraProject.id,
        title: '[Demo] Practice positioning & service taxonomy outline',
        description: 'Illustrative task: Draft informational structure for core legal service areas.',
        assignedToId: teamUser ? teamUser.id : null,
        status: 'COMPLETED',
        priority: 'HIGH',
        isClientVisible: true,
      },
      {
        projectId: auraProject.id,
        title: '[Demo] Visual identity & typography palette concept',
        description: 'Illustrative task: Prepared understated navy, slate, and gold typographic system.',
        assignedToId: teamUser ? teamUser.id : null,
        status: 'COMPLETED',
        priority: 'HIGH',
        isClientVisible: true,
      },
      {
        projectId: auraProject.id,
        title: '[Demo] Website sitemap & consultation intake wireframe',
        description: 'Illustrative task: Designing clear navigation and structured inquiry steps.',
        assignedToId: teamUser ? teamUser.id : null,
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        isClientVisible: true,
      },
      {
        projectId: auraProject.id,
        title: '[Demo] Practice-area search visibility & SEO checklist',
        description: 'Illustrative task: Identifying informational search queries and page metadata guidelines.',
        assignedToId: adminUser ? adminUser.id : null,
        status: 'IN_REVIEW',
        priority: 'MEDIUM',
        isClientVisible: true,
      },
      {
        projectId: auraProject.id,
        title: '[Demo] Informational disclaimer & accessibility review',
        description: 'Illustrative task: Ensuring clean readability and mobile accessibility across pages.',
        assignedToId: teamUser ? teamUser.id : null,
        status: 'TODO',
        priority: 'MEDIUM',
        isClientVisible: true,
      },
      {
        projectId: auraProject.id,
        title: '[Internal Demo] Configure staging environment & security headers',
        description: 'Internal operations demo task — hidden from the client portal.',
        assignedToId: adminUser ? adminUser.id : null,
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        isClientVisible: false,
      },
      {
        projectId: auraProject.id,
        title: '[Internal Demo] Prepare technical SEO schema template',
        description: 'Internal engineering demo task — hidden from the client portal.',
        assignedToId: adminUser ? adminUser.id : null,
        status: 'TODO',
        priority: 'LOW',
        isClientVisible: false,
      },
    ],
  });

  // Deliverables: Website design, branding, SEO — both APPROVED and PENDING_APPROVAL
  const auraApprovedDeliverable = await prisma.deliverable.create({
    data: {
      projectId: auraProject.id,
      name: '[Demo Deliverable] Brand Identity & Visual Guidelines Concept',
      description:
        'Illustrative branding deliverable demonstrating typography pairing, calm legal color palette, and digital stationery layout. Simulated demo asset.',
      fileUrl: null,
      previewUrl: null,
      deliverableType: 'BRAND_ASSET',
      status: 'APPROVED',
      uploadedBy: 'VyparX Creative Team (Demo)',
    },
  });

  await prisma.approval.create({
    data: {
      deliverableId: auraApprovedDeliverable.id,
      userId: auraUser.id,
      action: 'APPROVED',
      comment: '[Illustrative Demo Approval] Sample approved state for demonstration purposes.',
    },
  });

  await prisma.deliverable.create({
    data: {
      projectId: auraProject.id,
      name: '[Demo Deliverable] Practice Website Wireframe & UX Structure',
      description:
        'Illustrative website design deliverable outlining homepage hierarchy, practice overview sections, and structured consultation request flow. Simulated demo asset.',
      fileUrl: null,
      previewUrl: null,
      deliverableType: 'WEBSITE_DESIGN',
      status: 'PENDING_APPROVAL',
      uploadedBy: 'VyparX Design Team (Demo)',
    },
  });

  await prisma.deliverable.create({
    data: {
      projectId: auraProject.id,
      name: '[Demo Deliverable] Search Visibility & Local SEO Strategy Brief',
      description:
        'Illustrative SEO deliverable covering informational search intent structure, clean metadata templates, and discovery readiness checks. Simulated demo asset.',
      fileUrl: null,
      previewUrl: null,
      deliverableType: 'SEO_REPORT',
      status: 'PENDING_APPROVAL',
      uploadedBy: 'VyparX Growth Team (Demo)',
    },
  });

  // Sample Monthly Report
  await prisma.report.create({
    data: {
      businessId: auraBusiness.id,
      title: 'Sample Monthly Digital Readiness & Growth Report (Illustrative)',
      period: 'Sample Period — Month 1 (Demo)',
      summary:
        'Illustrative sample report showing how VyparX presents monthly readiness progress, milestone tracking, and next-step priorities. All figures and observations are simulated demo content and do not represent completed work for Aura Law Services.',
      metrics: JSON.stringify({
        workspaceMode: 'Illustrative Demo',
        digitalReadinessScore: 58,
        milestonesCompleted: '2 of 6 (Demo)',
        deliverablesAwaitingReview: 2,
        visibleTasksCompleted: '2 of 5 (Demo)',
        currentFocus: 'Website Strategy (Demo)',
      }),
      recommendations: JSON.stringify([
        '[Sample] Review the Website Wireframe & UX Structure demo deliverable',
        '[Sample] Review the Search Visibility & Local SEO Strategy Brief demo deliverable',
        '[Sample] Align on informational practice-area summaries and consultation intake fields',
      ]),
    },
  });

  // Notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: auraUser.id,
        title: '[Demo] Welcome to the Aura Law Services Demo Workspace',
        message:
          'Explore simulated milestones, tasks, deliverables, and sample reporting. Content is illustrative only.',
        type: 'INFO',
        link: '/client/dashboard',
        read: false,
      },
      {
        userId: auraUser.id,
        title: '[Demo] Illustrative Deliverables Ready for Review',
        message:
          'Two simulated deliverables (Website Wireframe & SEO Brief) are marked Pending Approval for demo walkthroughs.',
        type: 'ACTION_REQUIRED',
        link: '/client/deliverables',
        read: false,
      },
      {
        userId: auraUser.id,
        title: '[Demo] Sample Monthly Growth Report Available',
        message:
          'Review the illustrative Month 1 sample growth report in Growth Reports.',
        type: 'SUCCESS',
        link: '/client/reports',
        read: false,
      },
    ],
  });

  // Activity Log
  await prisma.activityLog.create({
    data: {
      userId: auraUser.id,
      businessId: auraBusiness.id,
      action: 'DEMO_WORKSPACE_SEEDED',
      entityType: 'Business',
      entityId: auraBusiness.id,
      metadata: JSON.stringify({
        name: auraBusiness.name,
        customerStatus: 'PROSPECT',
        isDemoWorkspace: true,
      }),
    },
  });

  return { auraUser, auraBusiness };
}

async function main() {
  const auraOnly = process.argv.includes('--aura-only');

  if (!auraOnly && process.env.NODE_ENV === 'production' && process.env.ALLOW_DESTRUCTIVE_SEED !== 'true') {
    console.error(
      '❌ Refusing to run destructive seed wipe in production. Set ALLOW_DESTRUCTIVE_SEED=true only if intentional, or pass --aura-only.'
    );
    process.exit(1);
  }

  if (auraOnly) {
    console.log('🌱 Seeding Aura Law Services demo workspace only (non-destructive)...');
    const adminUser = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
    const teamUser = await prisma.user.findFirst({ where: { role: 'TEAM_MEMBER' } });
    await seedAuraDemoWorkspace(adminUser, teamUser);
    console.log('✅ Aura Law Services demo workspace seeded cleanly.');
    return;
  }

  console.log('🌱 Starting VyparX database seed...');

  // Clean existing data (development only)
  await prisma.activityLog.deleteMany({});
  await prisma.notification.deleteMany({});
  await prisma.supportRequest.deleteMany({});
  await prisma.report.deleteMany({});
  await prisma.approval.deleteMany({});
  await prisma.deliverable.deleteMany({});
  await prisma.task.deleteMany({});
  await prisma.milestone.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.proposalItem.deleteMany({});
  await prisma.proposal.deleteMany({});
  await prisma.roadmapStage.deleteMany({});
  await prisma.roadmap.deleteMany({});
  await prisma.audit.deleteMany({});
  await prisma.lead.deleteMany({});
  await prisma.business.deleteMany({});
  await prisma.user.deleteMany({});

  const defaultPasswordHash = await bcrypt.hash('password123', 10);

  // 1. Admin User
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@demo.vyparx.local',
      passwordHash: defaultPasswordHash,
      name: 'Rishabh (VyparX Admin)',
      phone: '+91 98765 43210',
      role: 'ADMIN',
    },
  });

  // 2. Team Member
  const teamUser = await prisma.user.create({
    data: {
      email: 'team@demo.vyparx.local',
      passwordHash: defaultPasswordHash,
      name: 'Ananya Sharma (Growth Specialist)',
      phone: '+91 98765 43211',
      role: 'TEAM_MEMBER',
    },
  });

  // 3. Prospect User (Sharma Handicrafts)
  const prospectUser = await prisma.user.create({
    data: {
      email: 'business@demo.vyparx.local',
      passwordHash: defaultPasswordHash,
      name: 'Ramesh Sharma',
      phone: '+91 98111 22334',
      role: 'CLIENT',
    },
  });

  const prospectBusiness = await prisma.business.create({
    data: {
      ownerId: prospectUser.id,
      name: 'Sharma Handicrafts & Woodcrafts',
      category: 'Handicrafts',
      description: 'Handcrafted teak wood home decor, traditional Rajasthani jaali work, and artisanal sculptures made by local master craftsmen.',
      city: 'Jaipur',
      state: 'Rajasthan',
      country: 'India',
      phone: '+91 98111 22334',
      email: 'business@demo.vyparx.local',
      website: '',
      instagram: '@sharmahandicrafts_jaipur',
      facebook: '',
      goals: JSON.stringify([
        'Build a professional website',
        'Get more customers',
        'Reach customers across India',
        'Sell online'
      ]),
      discoveryMethods: JSON.stringify([
        'Walk-in',
        'Word of mouth'
      ]),
      customerStatus: 'AUDIT_REQUESTED',
      growthStage: 'LOCAL',
      digitalReadinessScore: 64,
    },
  });

  // Create Lead for Prospect
  await prisma.lead.create({
    data: {
      businessId: prospectBusiness.id,
      ownerId: prospectUser.id,
      status: 'AUDIT_REQUESTED',
      source: 'WEBSITE_SIGNUP',
      score: 64,
      notes: 'Strong local craftsmanship, high potential for national e-commerce reach.',
    },
  });

  // Create Audit for Prospect
  const rawAuditAnswers = {
    websiteStatus: 'none',
    socialMediaPresence: 'basic',
    googleBusiness: 'claimed_unoptimized',
    onlineSelling: 'offline_only',
    brandingStatus: 'basic_logo',
    marketingBudget: 'moderate',
    primaryGoal: 'national_reach',
  };

  const auditStrengths = [
    'Authentic handcrafted product catalogue with strong local artisan heritage',
    'Active offline customer trust with positive word-of-mouth reputation',
    'Clear ambition to scale to pan-India customers'
  ];

  const auditWeaknesses = [
    'No direct-to-consumer website or online catalogue for national buyers',
    'Google Business Profile is unoptimized and missing high-resolution product photos',
    'Inconsistent social media presence with no structured content calendar'
  ];

  const auditRecommendations = [
    'Priority 1: Build a high-speed, mobile-optimized catalog website with WhatsApp inquiry integration',
    'Priority 2: Optimize Google Business Profile with local SEO keywords and customer review funnel',
    'Priority 3: Launch targeted visual branding & Instagram showcase strategy for national craft buyers'
  ];

  await prisma.audit.create({
    data: {
      businessId: prospectBusiness.id,
      status: 'SUBMITTED',
      overallScore: 64,
      websiteScore: 10,
      seoScore: 15,
      googleScore: 40,
      socialScore: 35,
      brandingScore: 50,
      salesScore: 20,
      rawAnswers: JSON.stringify(rawAuditAnswers),
      strengths: JSON.stringify(auditStrengths),
      weaknesses: JSON.stringify(auditWeaknesses),
      recommendations: JSON.stringify(auditRecommendations),
      internalNotes: 'Prospect needs digital foundation package. High conversion probability.',
    },
  });

  // Create Roadmap for Prospect
  const prospectRoadmap = await prisma.roadmap.create({
    data: {
      businessId: prospectBusiness.id,
      title: 'Sharma Handicrafts 6-Stage Digital Growth Roadmap',
      description: 'Strategic roadmap to transform local Jaipur workshop into a recognized national brand.',
    },
  });

  const stages = [
    {
      title: 'Phase 1: Digital Foundation',
      description: 'Establish official online presence with brand identity and high-converting catalog website.',
      order: 1,
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      recommendedServices: JSON.stringify(['Website Development', 'Branding & Visual Kit']),
      estimatedWeeks: 2,
    },
    {
      title: 'Phase 2: Local & Search Discoverability',
      description: 'Optimize Google Presence, local citations, and regional search visibility.',
      order: 2,
      status: 'AVAILABLE',
      priority: 'HIGH',
      recommendedServices: JSON.stringify(['Google Business Optimization', 'Local SEO']),
      estimatedWeeks: 3,
    },
    {
      title: 'Phase 3: Customer Trust & Social Proof',
      description: 'Automated review collection, verified badges, and active social showcase.',
      order: 3,
      status: 'LOCKED',
      priority: 'MEDIUM',
      recommendedServices: JSON.stringify(['Social Media Management', 'Review Funnels']),
      estimatedWeeks: 4,
    },
    {
      title: 'Phase 4: Online Sales & Direct Inquiries',
      description: 'Direct inquiry forms, WhatsApp commerce, and payment checkout capabilities.',
      order: 4,
      status: 'LOCKED',
      priority: 'MEDIUM',
      recommendedServices: JSON.stringify(['E-commerce Enablement', 'Payment Gateway Integration']),
      estimatedWeeks: 4,
    },
    {
      title: 'Phase 5: National Expansion',
      description: 'Targeted pan-India ad campaigns and multi-city delivery logistics setup.',
      order: 5,
      status: 'LOCKED',
      priority: 'MEDIUM',
      recommendedServices: JSON.stringify(['National Performance Ads', 'Logistics Partnerships']),
      estimatedWeeks: 6,
    },
    {
      title: 'Phase 6: Global Reach',
      description: 'Cross-border commerce, international shipping, and global marketplace listings.',
      order: 6,
      status: 'LOCKED',
      priority: 'LOW',
      recommendedServices: JSON.stringify(['Global SEO', 'Export Documentation Prep']),
      estimatedWeeks: 8,
    },
  ];

  for (const st of stages) {
    await prisma.roadmapStage.create({
      data: {
        roadmapId: prospectRoadmap.id,
        ...st,
      },
    });
  }

  // 4. Active Client User (Artisan Heritage Silks)
  const clientUser = await prisma.user.create({
    data: {
      email: 'client@demo.vyparx.local',
      passwordHash: defaultPasswordHash,
      name: 'Priya Iyer',
      phone: '+91 98222 33445',
      role: 'CLIENT',
    },
  });

  const clientBusiness = await prisma.business.create({
    data: {
      ownerId: clientUser.id,
      name: 'Artisan Heritage Silks',
      category: 'Fashion',
      description: 'Pure Kanchipuram and Banarasi handloom silk sarees woven directly by master weavers with silk mark certification.',
      city: 'Varanasi',
      state: 'Uttar Pradesh',
      country: 'India',
      phone: '+91 98222 33445',
      email: 'client@demo.vyparx.local',
      website: 'https://artisanheritagesilks.demo.vyparx.com',
      instagram: '@artisanheritagesilks',
      facebook: 'artisanheritagesilks',
      goals: JSON.stringify([
        'Build a website',
        'Reach customers across India',
        'Sell online',
        'Build social media presence'
      ]),
      discoveryMethods: JSON.stringify([
        'Walk-in',
        'Instagram',
        'Word of mouth'
      ]),
      customerStatus: 'ACTIVE_CLIENT',
      growthStage: 'ONLINE_DISCOVERY',
      digitalReadinessScore: 82,
    },
  });

  // Lead for Client (Converted)
  await prisma.lead.create({
    data: {
      businessId: clientBusiness.id,
      ownerId: clientUser.id,
      status: 'CONVERTED',
      source: 'DIRECT_CONTACT',
      score: 82,
      notes: 'Converted client. Active Phase 1 delivery in progress.',
    },
  });

  // Proposal for Client (Accepted)
  const clientProposal = await prisma.proposal.create({
    data: {
      businessId: clientBusiness.id,
      title: 'VyparX Growth Acceleration Package - Heritage Saree Edition',
      description: 'Complete digital foundation setup including modern brand identity, responsive high-speed catalog website, and Google Search & Maps optimization.',
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      status: 'ACCEPTED',
      totalAmount: 49999,
      currency: 'INR',
      acceptedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      clientFeedback: 'Looking forward to the website launch and reaching customers in Mumbai and Delhi!',
    },
  });

  await prisma.proposalItem.createMany({
    data: [
      {
        proposalId: clientProposal.id,
        service: 'Website & Digital Catalog Development',
        description: 'Next.js high-speed web catalog with mobile-first UI and direct WhatsApp ordering.',
        quantity: 1,
        price: 29999,
      },
      {
        proposalId: clientProposal.id,
        service: 'Google Business & Local SEO Optimization',
        description: 'Profile optimization, keyword integration, and local review acceleration funnel.',
        quantity: 1,
        price: 10000,
      },
      {
        proposalId: clientProposal.id,
        service: 'Brand Identity & Social Media Launch Kit',
        description: 'High-res logo refinement, brand color guide, and 15 custom launch post templates.',
        quantity: 1,
        price: 10000,
      },
    ],
  });

  // Active Project for Client
  const clientProject = await prisma.project.create({
    data: {
      businessId: clientBusiness.id,
      name: 'Digital Foundation & Pan-India Launch',
      description: 'End-to-end digital setup: Brand styling, custom responsive catalog, Google SEO, and WhatsApp inquiry funnel.',
      status: 'IN_PROGRESS',
      progress: 78,
      startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    },
  });

  // Milestones
  const m1 = await prisma.milestone.create({
    data: {
      projectId: clientProject.id,
      title: '1. Brand Kit & Visual Assets',
      description: 'Logo finalize, typography, color scheme, and banner designs',
      order: 1,
      status: 'COMPLETED',
    },
  });

  const m2 = await prisma.milestone.create({
    data: {
      projectId: clientProject.id,
      title: '2. Website Design & Catalog Integration',
      description: 'UI/UX mockups, saree collection structure, and mobile checkout design',
      order: 2,
      status: 'IN_PROGRESS',
    },
  });

  const m3 = await prisma.milestone.create({
    data: {
      projectId: clientProject.id,
      title: '3. SEO & Google Business Setup',
      description: 'Local keyword injection and verified business listing setup',
      order: 3,
      status: 'AVAILABLE',
    },
  });

  const m4 = await prisma.milestone.create({
    data: {
      projectId: clientProject.id,
      title: '4. Quality Assurance & Public Launch',
      description: 'Cross-device verification, speed audit, and production domain link',
      order: 4,
      status: 'LOCKED',
    },
  });

  // Tasks
  await prisma.task.createMany({
    data: [
      {
        projectId: clientProject.id,
        title: 'Complete brand color palette and font pairing',
        description: 'Prepared royal silk gold and deep maroon styling guide.',
        assignedToId: teamUser.id,
        status: 'COMPLETED',
        priority: 'HIGH',
        isClientVisible: true,
      },
      {
        projectId: clientProject.id,
        title: 'Develop responsive homepage & product showcase',
        description: 'Implemented fast loading saree gallery with zoom and filter.',
        assignedToId: teamUser.id,
        status: 'COMPLETED',
        priority: 'HIGH',
        isClientVisible: true,
      },
      {
        projectId: clientProject.id,
        title: 'Review and approve Homepage Deliverable with client',
        description: 'Awaiting client approval on homepage wireframe and color hierarchy.',
        assignedToId: adminUser.id,
        status: 'IN_REVIEW',
        priority: 'HIGH',
        isClientVisible: true,
      },
      {
        projectId: clientProject.id,
        title: 'Configure WhatsApp direct checkout hook',
        description: 'Integrate pre-filled product SKU messages for fast mobile buyer conversion.',
        assignedToId: teamUser.id,
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        isClientVisible: true,
      },
      {
        projectId: clientProject.id,
        title: 'Internal server configuration and SSL certificate setup',
        description: 'Deploying edge worker caching and domain DNS routing.',
        assignedToId: adminUser.id,
        status: 'TODO',
        priority: 'MEDIUM',
        isClientVisible: false, // Internal task
      },
    ],
  });

  // Deliverables
  const deliverable1 = await prisma.deliverable.create({
    data: {
      projectId: clientProject.id,
      name: 'Official Website Homepage & Catalog Mockup (v1.2)',
      description: 'Complete high-fidelity design of the homepage featuring handloom heritage storytelling, featured saree collection, and quick WhatsApp inquiry drawer.',
      fileUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
      previewUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
      deliverableType: 'WEBSITE_DESIGN',
      status: 'PENDING_APPROVAL',
      uploadedBy: 'VyparX Design Team',
    },
  });

  const deliverable2 = await prisma.deliverable.create({
    data: {
      projectId: clientProject.id,
      name: 'Refined Brand Logo & Vector Asset Pack',
      description: 'Silk Mark certified logo variants in SVG, PNG, and print-ready PDF formats with gold foil emblem.',
      fileUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      previewUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      deliverableType: 'LOGO',
      status: 'APPROVED',
      uploadedBy: 'VyparX Creative Lead',
    },
  });

  await prisma.approval.create({
    data: {
      deliverableId: deliverable2.id,
      userId: clientUser.id,
      action: 'APPROVED',
      comment: 'Loved the gold foil emblem! Matches our heritage aesthetic perfectly.',
    },
  });

  // Report for Client
  await prisma.report.create({
    data: {
      businessId: clientBusiness.id,
      title: 'October 2026 Growth & Readiness Report',
      period: 'October 2026',
      summary: 'Strong digital foundation progress. Website design is 90% finalized. Google search indexing prepared. Initial inquiries funnel ready for launch.',
      metrics: JSON.stringify({
        digitalReadinessScore: 82,
        tasksCompleted: 8,
        tasksTotal: 10,
        milestonesAchieved: 2,
        estimatedLaunchDate: '15 Nov 2026',
        projectedTrafficReach: 'Pan-India (Metro Tier 1 & 2)',
      }),
      recommendations: JSON.stringify([
        'Approve the website homepage mockup to proceed with live deployment',
        'Prepare 10 high-resolution photos of upcoming festival saree collection',
        'Finalize UPI business payment handle for direct invoice processing'
      ]),
    },
  });

  // Support Request for Client
  await prisma.supportRequest.create({
    data: {
      businessId: clientBusiness.id,
      userId: clientUser.id,
      subject: 'Inquiry regarding domain name connection',
      message: 'Hi VyparX team, we already own artisanheritagesilks.in on GoDaddy. How do we point it to the new website?',
      priority: 'MEDIUM',
      status: 'IN_PROGRESS',
      adminReply: 'Hello Priya! Our team will send you the exact DNS records (A and CNAME records) within 24 hours to link your GoDaddy domain.',
    },
  });

  // Notifications for Client
  await prisma.notification.createMany({
    data: [
      {
        userId: clientUser.id,
        title: 'Deliverable Ready for Approval',
        message: 'Your website homepage design (v1.2) is ready for review. Please approve or request changes.',
        type: 'ACTION_REQUIRED',
        link: '/client/deliverables',
        read: false,
      },
      {
        userId: clientUser.id,
        title: 'Support Ticket Updated',
        message: 'VyparX team responded to your inquiry regarding domain connection.',
        type: 'INFO',
        link: '/client/support',
        read: false,
      },
      {
        userId: prospectUser.id,
        title: 'Digital Audit Completed',
        message: 'Your Digital Readiness Score is 64/100. Check your growth roadmap.',
        type: 'SUCCESS',
        link: '/business/roadmap',
        read: false,
      },
    ],
  });

  // Activity Logs
  await prisma.activityLog.createMany({
    data: [
      {
        userId: prospectUser.id,
        businessId: prospectBusiness.id,
        action: 'BUSINESS_ONBOARDED',
        entityType: 'Business',
        entityId: prospectBusiness.id,
        metadata: JSON.stringify({ name: prospectBusiness.name, category: 'Handicrafts' }),
      },
      {
        userId: prospectUser.id,
        businessId: prospectBusiness.id,
        action: 'AUDIT_SUBMITTED',
        entityType: 'Audit',
        entityId: prospectBusiness.id,
        metadata: JSON.stringify({ score: 64 }),
      },
      {
        userId: clientUser.id,
        businessId: clientBusiness.id,
        action: 'PROPOSAL_ACCEPTED',
        entityType: 'Proposal',
        entityId: clientProposal.id,
        metadata: JSON.stringify({ totalAmount: 49999 }),
      },
      {
        userId: adminUser.id,
        businessId: clientBusiness.id,
        action: 'PROJECT_CREATED',
        entityType: 'Project',
        entityId: clientProject.id,
        metadata: JSON.stringify({ name: clientProject.name }),
      },
      {
        userId: clientUser.id,
        businessId: clientBusiness.id,
        action: 'DELIVERABLE_APPROVED',
        entityType: 'Deliverable',
        entityId: deliverable2.id,
        metadata: JSON.stringify({ deliverableName: deliverable2.name }),
      },
    ],
  });

  // 5. Aura Law Services — Demo Workspace (PROSPECT with isDemoWorkspace = true)
  await seedAuraDemoWorkspace(adminUser, teamUser);

  console.log('✅ VyparX database seeded successfully!');
  console.log('--------------------------------------------------');
  console.log('Demo Credentials:');
  console.log('1. Admin:         admin@demo.vyparx.local     / password123');
  console.log('2. Team:          team@demo.vyparx.local      / password123');
  console.log('3. Client:        client@demo.vyparx.local    / password123');
  console.log('4. Prospect:      business@demo.vyparx.local  / password123');
  console.log(`5. Aura Demo:     ${AURA_DEMO_EMAIL} / ${AURA_DEMO_PASSWORD} (PROSPECT + Demo Workspace)`);
  console.log('--------------------------------------------------');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
