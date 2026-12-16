import { Sprout, TreePine, Users, GraduationCap, HeartPulse } from "lucide-react";
import agricultureImg from "../../assets/focus-agriculture.jpg";
import environmentImg from "../../assets/focus-environment.jpg";
import empowermentImg from "../../assets/focus-empowerment.jpg";
import educationImg from "../../assets/focus-education.jpg";
import healthcareImg from "../../assets/focus-healthcare.jpg";
import fieldSessionImg from "../../assets/image-4.jpeg";
import womenGroupImg from "../../assets/image-5.jpeg";
import mentorSessionImg from "../../assets/image-6.jpeg";
import communityEventImg from "../../assets/image-1.jpeg";
import landscapeImg from "../../assets/header-partner.jpg";

export const focusTracks = [
  {
    id: "agriculture",
    tab: "Agriculture & Farmers",
    shortFirst: "Agriculture &",
    shortSecond: "Farmer support",
    title: "Agriculture &",
    highlight: "Farmer Support",
    fullTitle: "Agriculture & Farmer Support",
    eyebrow: "Focus Area 01",
    icon: Sprout,
    audience: "Smallholder Farmers · FPOs · Rural Producers",
    headerImage: agricultureImg,
    headerPosition: "object-[center_22%]",
    fieldImage: fieldSessionImg,
    fieldCaption: "Practical field mentorship with farming families and FPO representatives",
    summary:
      "Equipping farming families with technical know-how, sustainable crop practices, and market-oriented rural advisory to improve productivity and farm income.",
    deepDive:
      "Agriculture remains the backbone of rural livelihoods, yet smallholder farmers often lack timely access to agronomic expertise, post-harvest planning, and direct markets. Brothers & Associates Welfare Trust connects experienced plant pathologists, agronomists, and rural marketing specialists directly with farming communities and FPOs.",
    interventions: [
      "Comprehensive capacity-building in farming, horticulture, fisheries, and animal husbandry",
      "Technical guidance on agri-rural marketing and digital empowerment for FPOs",
      "Expert field sessions led by agronomists, plant pathologists, and retired banking specialists",
      "Guidance on input efficiency, crop health management, and collective market linkages",
    ],
    outcomes: [
      "Improved farm productivity across horticulture and allied activities",
      "Stronger bargaining power through collective FPO participation",
      "Practical digital literacy for pricing and market reach",
    ],
    deliverables: [
      {
        step: "01",
        title: "Crop & Collective Assessment",
        detail: "Mapping local cropping patterns, soil health challenges, and FPO needs directly with village producers.",
      },
      {
        step: "02",
        title: "Agronomy & Finance Workshops",
        detail: "On-ground technical sessions with plant pathologists, agronomists, and retired banking advisors.",
      },
      {
        step: "03",
        title: "Market-Ready FPO Linkages",
        detail: "Introducing digital marketing tools and rural value-chain connections that farmers own long-term.",
      },
    ],
    mentors: ["Asif Riaz (Plant Pathologist & Agri-Marketing)", "Dr. Subhasis Bhattacharjya (Ph.D. Agronomy)"],
    sdgs: ["SDG 2 · Zero Hunger", "SDG 8 · Decent Work", "SDG 15 · Life on Land"],
  },
  {
    id: "environment",
    tab: "Environment & Ecology",
    shortFirst: "Environment &",
    shortSecond: "Sustainability",
    title: "Environment &",
    highlight: "Sustainability",
    fullTitle: "Environment & Sustainability",
    eyebrow: "Focus Area 02",
    icon: TreePine,
    audience: "Rural & Peri-Urban Communities · Local Institutions",
    headerImage: environmentImg,
    headerPosition: "object-center",
    fieldImage: landscapeImg,
    fieldCaption: "Community-stewarded plantation and green landscape restoration",
    summary:
      "Driving community-led ecological conservation through afforestation, green landscaping, responsible resource management, and climate action.",
    deepDive:
      "Lasting environmental restoration only succeeds when local residents become its active stewards. Our environmental initiatives combine large-scale tree plantation and green landscaping with practical community awareness on water conservation, waste management, and nature-based carbon reduction.",
    interventions: [
      "Large-scale plantation drives, biodiversity conservation, and green landscaping",
      "Nature-based solutions aimed at carbon emission reduction",
      "Community awareness on responsible waste management, water conservation, and pollution control",
      "Mobilizing local youth and community volunteers for sustained sapling care",
    ],
    outcomes: [
      "Expanded green cover and healthier local micro-ecosystems",
      "Reduced local waste and improved community water stewardship",
      "Community ownership over planted trees and green zones",
    ],
    deliverables: [
      {
        step: "01",
        title: "Site & Biodiversity Mapping",
        detail: "Identifying degraded community plots, institutions, and green corridors suitable for native species.",
      },
      {
        step: "02",
        title: "Community Plantation Drives",
        detail: "Coordinated planting along with eco-awareness workshops on soil, water, and waste care.",
      },
      {
        step: "03",
        title: "Local Stewardship & Care",
        detail: "Training local volunteers and institutions to protect, water, and monitor green cover over seasons.",
      },
    ],
    mentors: ["Asif Riaz (Environmental & Rural Advisor)", "Trust Community Coordinators"],
    sdgs: ["SDG 13 · Climate Action", "SDG 6 · Clean Water", "SDG 15 · Life on Land"],
  },
  {
    id: "empowerment",
    tab: "Women & Youth",
    shortFirst: "Women & youth",
    shortSecond: "Empowerment",
    title: "Women & Youth",
    highlight: "Empowerment",
    fullTitle: "Women & Youth Empowerment",
    eyebrow: "Focus Area 03",
    icon: Users,
    audience: "Women SHGs · Women-Led Enterprises · Rural Youth",
    headerImage: empowermentImg,
    headerPosition: "object-[center_22%]",
    fieldImage: womenGroupImg,
    fieldCaption: "Interactive enterprise and digital growth workshop with women SHG members",
    summary:
      "Connecting women and rural youth with practical digital tools, enterprise training, and holistic development opportunities for independent livelihoods.",
    deepDive:
      "Economic independence transforms entire households. We partner with women-led Self-Help Groups (SHGs), micro-enterprises, and rural youth to bridge the gap between local craftsmanship/produce and modern digital markets—while nurturing youth confidence through career guidance, arts, and athletics.",
    interventions: [
      "Strategic digital marketing solutions to grow revenue for women-led enterprises, FPOs, and SHGs",
      "Market-driven career guidance and self-employment mentorship for rural youth",
      "Holistic youth engagement through artistic expression, cultural heritage, and athletic excellence",
      "Practical enterprise branding, packaging, and customer outreach guidance",
    ],
    outcomes: [
      "Higher commercial visibility and income potential for SHG products",
      "Clear career pathways and self-employment confidence for rural youth",
      "Active participation in cultural, creative, and sporting spaces",
    ],
    deliverables: [
      {
        step: "01",
        title: "SHG & Youth Cohort Discovery",
        detail: "Understanding existing skills, handmade products, and aspirations among women groups and youth.",
      },
      {
        step: "02",
        title: "E-Marketing & Career Mentoring",
        detail: "Hands-on digital marketing, business planning, and structured career sessions with industry specialists.",
      },
      {
        step: "03",
        title: "Independent Enterprise Growth",
        detail: "Equipping women entrepreneurs and youth collectives to manage digital sales and partnerships independently.",
      },
    ],
    mentors: ["Aksa Nasir (IT & E-Marketing Specialist)", "Seema Parveen (Economist & Career Designer)"],
    sdgs: ["SDG 5 · Gender Equality", "SDG 8 · Decent Work", "SDG 10 · Reduced Inequalities"],
  },
  {
    id: "education",
    tab: "Education & Skills",
    shortFirst: "Education &",
    shortSecond: "Skill development",
    title: "Education &",
    highlight: "Skill Development",
    fullTitle: "Education & Skill Development",
    eyebrow: "Focus Area 04",
    icon: GraduationCap,
    audience: "Students · Young Learners · Community Leaders",
    headerImage: educationImg,
    headerPosition: "object-[center_22%]",
    fieldImage: mentorSessionImg,
    fieldCaption: "Domain experts conducting career and digital literacy workshops",
    summary:
      "Supporting future-ready learning, vocational readiness, and thoughtful innovation so learners build confidence and solve everyday challenges.",
    deepDive:
      "Quality education goes beyond textbooks—it prepares young learners and emerging entrepreneurs to thrive in a fast-changing economy. Our consortium of educators, economists, and technology entrepreneurs designs practical workshops covering career readiness, digital literacy, and applied problem-solving.",
    interventions: [
      "Structured career guidance and practical skill-building workshops",
      "Digital literacy and practical technology adoption for emerging entrepreneurs",
      "Professional-grade advisory and training modules designed with academic & industry specialists",
      "Mentoring students to connect learning with real local enterprise opportunities",
    ],
    outcomes: [
      "Stronger digital fluency and workplace confidence among learners",
      "Practical exposure to modern careers, entrepreneurship, and financial basics",
      "Informed academic and vocational decision-making for rural youth",
    ],
    deliverables: [
      {
        step: "01",
        title: "Skill & Learning Gap Review",
        detail: "Identifying practical digital, communication, and career-readiness needs with local learners.",
      },
      {
        step: "02",
        title: "Interactive Training Modules",
        detail: "Delivering workshop-based learning led by educators, software developers, and career mentors.",
      },
      {
        step: "03",
        title: "Continuous Peer Mentorship",
        detail: "Connecting promising learners with ongoing advisory and community enterprise networks.",
      },
    ],
    mentors: ["Seema Parveen (Educator & Career Ideas Designer)", "Aksa Nasir (Software Developer & Growth)"],
    sdgs: ["SDG 4 · Quality Education", "SDG 8 · Decent Work", "SDG 9 · Innovation"],
  },
  {
    id: "healthcare",
    tab: "Healthcare & Welfare",
    shortFirst: "Healthcare &",
    shortSecond: "Social welfare",
    title: "Healthcare &",
    highlight: "Social Welfare",
    fullTitle: "Healthcare & Social Welfare",
    eyebrow: "Focus Area 05",
    icon: HeartPulse,
    audience: "Women · Children · Underserved Families",
    headerImage: healthcareImg,
    headerPosition: "object-[center_22%]",
    fieldImage: communityEventImg,
    fieldCaption: "Community health, nutrition, and social welfare outreach gathering",
    summary:
      "Strengthening access to essential wellness support, nutrition education, and mental health awareness while protecting community dignity.",
    deepDive:
      "Healthy, informed families form the foundation of resilient communities. We organize interactive workshops focused on women's and children's nutrition, preventive everyday wellness, and mental health awareness—working alongside local partners to reach underserved families with empathy and dignity.",
    interventions: [
      "Interactive health, nutrition, and preventive wellness workshops for women and children",
      "Mental health awareness and practical everyday well-being education",
      "Inclusive social welfare outreach delivered in partnership with local institutions",
      "Connecting families with trusted preventive care knowledge and community support",
    ],
    outcomes: [
      "Better household awareness of balanced nutrition and maternal-child wellness",
      "Reduced stigma around mental health and everyday stress management",
      "Dignified access to community-level welfare guidance",
    ],
    deliverables: [
      {
        step: "01",
        title: "Community Health Outreach",
        detail: "Collaborating with local coordinators and SHGs to invite women, children, and families openly.",
      },
      {
        step: "02",
        title: "Nutrition & Wellness Workshops",
        detail: "Interactive sessions led by nutrition trainers and social welfare facilitators in accessible language.",
      },
      {
        step: "03",
        title: "Sustained Family Awareness",
        detail: "Equipping community peers to reinforce everyday hygiene, nutrition, and mental well-being habits.",
      },
    ],
    mentors: ["Seema Parveen (Nutrition Trainer)", "BAWT Welfare & Partner Network"],
    sdgs: ["SDG 3 · Good Health & Well-being", "SDG 2 · Zero Hunger", "SDG 1 · No Poverty"],
  },
];
