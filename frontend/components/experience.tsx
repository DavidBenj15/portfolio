'use client'

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Accordion, AccordionItem } from "@heroui/accordion";


const experiences = [
    {
        name: 'SpaceX',
        title: 'Software Engineer Intern',
        location: 'Hawthorne, CA',
        date: 'September 2026 \u2013 December 2026',
        bullets: [
            'Enabled a 10x Starshield satellite production ramp by designing a distributed data model with cross-database transactions that isolates government-restricted data and controls work permissions for 24K+ users.',
            'Unified Starshield and SpaceX document search into one Elasticsearch query over 26K+ documents (4x faster, 80 \u2192 20 ms) by building isolated CDC \u2192 Kafka pipelines that keep controlled data segregated.',
            'Cut load time for SpaceX\'s most-used report (10K+ users, half the company) from 8.8 s to 1.2 s, saving 1,800+ user-hours a year, by migrating it from SSRS to a C#/Angular ERP service and speeding up its slowest query 65x.'
        ]
    },
    {
        name: 'Meta',
        title: 'Production Engineer Intern',
        location: 'Burlingame, CA',
        date: 'June 2026 \u2013 August 2026',
        bullets: [
            'Built a Rust CLI that automates LLM performance tuning end-to-end, optimizing latency and throughput for hundreds of Meta\'s production models; orchestrates safe deployment cloning, controlled load testing, and automated analysis.',
            'Accelerated discovery of potential optimizations from days to minutes by designing a recommendation agent that introspects model architecture and runtime metrics via tool use to propose tailored serving configs from 400+ configurations infeasible to explore manually.',
            'Eliminated human-in-the-loop iteration between multi-hour load testing trials by building an adaptive agent that identifies performance patterns and combines successful optimizations to autonomously select the next configuration to test.',
            'Drove adoption by collaborating with model owners to validate token streaming latency optimizations ahead of a new wearables LLM launch; surfaced configurations with up to 124% throughput gains on existing models.'
        ]
    },
    {
        name: 'NASA \u2013 National Aeronautics and Space Administration',
        title: 'Software Engineer Intern',
        location: 'Greenbelt, MD',
        date: 'May 2025 \u2013 May 2026',
        bullets: [
            'Accelerated review cycles for 500+ telescope proposals from 7 days to under 1 hour by building an AI-powered reviewer assignment system with constraint programming (Google OR-Tools, Django), enforcing 20+ optimization constraints.',
            'Enabled processing of 2+ hour optimization workflows by implementing Celery + Redis async architecture with Flower monitoring dashboard for mission-critical telescope proposal reviews.',
            'Built conflict-detection algorithms (RapidFuzz, Astropy) solving name disambiguation and coordinate matching challenges, ensuring bias-free reviewer assignments across $8 million in annual telescope funding decisions.',
            'Sustained uptime for NuSTAR and XRISM scientists during time-critical review cycles by orchestrating Kubernetes deployments \u2014 authoring manifests (Deployments, Ingress, CronJobs, PVCs) with Kustomize overlays and a GitHub Actions CI/CD pipeline enabling zero-downtime rolling updates.'
        ]
    },
    {
        name: 'Johns Hopkins Sports Analytics Research Group',
        title: 'Lead Software Engineer',
        location: 'Baltimore, MD',
        date: 'May 2024 \u2013 May 2025',
        bullets: [
            'Led a 9-person team to deliver the Atlantic League of Professional Baseball\'s first league-wide analytics platform, providing MLB-caliber data access and tool sharing that modernized team operations.',
            'Engineered and deployed ETL pipeline (Pandas, AWS Lambda, Docker) and RESTful API (PostgreSQL, API Gateway) democratizing 60K+ Trackman datapoints per game for 20+ developers building analytics tools.',
            'Launched a full-stack web app (Next.js, TypeScript, Express.js, Tailwind CSS) centralizing analytics tools; adopted by 100+ coaches, analysts, and staff for data-driven decision-making.'
        ]
    }
];

export default function ExperienceContent() {
    return (
        <div className="space-y-16">
            {/* Header Section */}
            <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-8xl font-bold text-foreground glow-white-soft">
                    Experience
                </h1>
            </div>

            {/* Timeline Section */}
            <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 md:left-80 top-0 bottom-0 w-0.5 bg-secondary/30 transform -translate-x-0.5"></div>

                <div className="space-y-12">
                    {experiences.map((experience, index) => (
                        <div key={index} className="relative flex flex-col md:flex-row items-start md:items-center">
                            {/* Date - Left side on desktop, top on mobile */}
                            <div className="w-full md:w-80 mb-4 md:mb-0 md:pr-8 flex justify-center md:justify-end">
                                <div className="text-right">
                                    <p className="text-lg font-bold text-primary">
                                        {experience.date}
                                    </p>
                                </div>
                            </div>

                            {/* Timeline dot */}
                            <div className="absolute left-1/2 md:left-80 top-6 md:top-8 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10 transform -translate-x-1/2"></div>

                            {/* Content - Right side */}
                            <div className="w-full md:flex-1 md:pl-8">
                                <Card
                                    className={`w-full cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-l-primary`}
                                >
                                    <CardHeader className="pb-3">
                                        <div className="flex flex-col space-y-2 w-full">
                                            <div className="flex justify-between items-start flex-wrap gap-2">
                                                <h2 className="text-xl sm:text-2xl font-bold text-foreground text-left">
                                                    {experience.name}
                                                </h2>
                                            </div>
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                                                <h3 className="text-lg font-semibold text-primary">
                                                    {experience.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground font-medium">
                                                    {experience.location}
                                                </p>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    {/* <Divider className="my-4" /> */}
                                    <CardFooter className="pt-0 pb-4">
                                        <Accordion isCompact>
                                            <AccordionItem key={index} className="text-muted-foreground leading-relaxed">
                                                <div className="space-y-3">
                                                    {experience.bullets.map((bullet, bulletIndex) => (
                                                        <div key={bulletIndex} className="flex items-start space-x-3">
                                                            <div className="w-2 h-2 rounded-full bg-primary/60 mt-2 flex-shrink-0"></div>
                                                            <p className="text-base text-muted-foreground leading-relaxed">
                                                                {bullet}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </AccordionItem>
                                        </Accordion>
                                    </CardFooter>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
