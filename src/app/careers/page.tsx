import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { CTACard } from "@/components/CTACard";

export const metadata: Metadata = {
  title: "Careers | Clifton Tree Service",
  description:
    "Join our team at Clifton Tree Service. We are a family-run tree care company in Leavenworth, WA looking for passionate arborists and crew members.",
  alternates: {
    canonical: "/careers",
  },
};

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-12 pb-12 px-8 max-md:px-4 relative">
        <Image
          src="/images/trees.svg"
          alt=""
          width={400}
          height={400}
          className="absolute top-24 -left-4 opacity-5 w-auto max-w-[50%] pointer-events-none"
        />
        <div className="max-w-container mx-auto relative">
          <Breadcrumbs items={[{ label: "Careers" }]} />
          <div className="flex gap-[3em] max-lg:flex-col">
            <div className="w-1/2 max-lg:w-full pt-4">
              <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-4 leading-[1.33]">
                Careers
              </p>
              <h1>Work with Us</h1>
              <div className="text-dark/80 leading-relaxed space-y-4 mt-4">
                <p>
                  Clifton Tree Service isn&apos;t just another tree care company &mdash;
                  we&apos;re a fast-growing, family-run team serving Leavenworth and
                  the surrounding communities, right in the heart of the Cascade
                  Mountains. Every day, we get to work outdoors in one of the most
                  beautiful places in Washington, tackling meaningful projects that
                  make homes safer, healthier, and more enjoyable.
                </p>
                <p>
                  We&apos;re committed to delivering professional, safe, and
                  top-quality tree care &mdash; but we&apos;re just as committed to
                  building a strong crew culture. That means backing each other up
                  on the job, celebrating wins together, and investing in every team
                  member&apos;s growth. When you join us, you&apos;re not just
                  getting a job &mdash; you&apos;re stepping into a career path with
                  training, mentorship, and clear opportunities to advance into
                  climbing, leadership, or even management.
                </p>
                <p>
                  If you&apos;re hardworking, safety-focused, and hungry to learn,
                  this is a place where your efforts are recognized and your skills
                  can grow quickly. You&apos;ll run pro-grade equipment, gain
                  industry-respected certifications, and know you&apos;re part of a
                  trusted, 5-star rated company that locals count on.
                </p>
                <p>
                  Come grow with us &mdash; your next adventure starts at Clifton
                  Tree Service.
                </p>
              </div>
            </div>
            <div className="w-1/2 max-lg:w-full">
              <Image
                src="/images/clifton-tree-service-gallery-6_1.avif"
                alt="Clifton Tree Service crew working in Leavenworth WA"
                width={600}
                height={450}
                className="rounded-l-[50px] w-full h-auto object-cover max-h-[600px] max-md:rounded-[5px]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Available Positions */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-8">Available Positions</h2>

          {/* Position 1: Grounds Crew */}
          <div className="mb-16">
            <h3 className="mb-4">
              Arborist Grounds Crew &mdash; Work &amp; Adventure in the Cascades
            </h3>

            <div className="space-y-4 text-dark/80 leading-relaxed">
              <p>
                <strong>Job Summary:</strong> At Clifton Tree Service, our Grounds
                Crew is the heartbeat of every project. You&apos;ll be working side
                by side with our climbers and crew leads, helping keep trees,
                properties, and our mountain community safe and beautiful. This is a
                role for someone who loves being outdoors, thrives on teamwork, and
                wants to build a career in arboriculture. Accuracy, reliability, and
                a safety-first mindset matter, but so does your attitude. We&apos;re
                looking for motivated, upbeat people who want to learn and grow in
                the industry.
              </p>

              <h5>What You&apos;ll Be Doing:</h5>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Driving trucks with trailers and making sure equipment is safe and
                  ready each day. Using chainsaws, handsaws, clippers, and ropes to
                  help shape, prune, and remove trees.
                </li>
                <li>
                  Hoisting tools to climbers and helping rig and lower branches
                  safely.
                </li>
                <li>
                  Running our chippers and loaders to clear debris and keep job sites
                  spotless.
                </li>
                <li>
                  Directing traffic when needed to keep our worksites safe.
                </li>
                <li>
                  Pitching in on stump grinding, Firewise cleanups, and whatever the
                  day calls for.
                </li>
                <li>
                  Most importantly, keeping the job site safe, professional, and
                  cleaner than we found it.
                </li>
              </ul>

              <h5>What Makes This Role Awesome:</h5>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  You get to spend your days outside in the Leavenworth area,
                  surrounded by mountains and forests. Every day is different &mdash;
                  one day pruning a maple in town, the next clearing hazard trees
                  near a cabin.
                </li>
                <li>
                  We provide training, gear, and a clear path to grow into climbing,
                  leadership, or specialized certifications.
                </li>
                <li>
                  You will be part of a fun, hard-working team that has each
                  other&apos;s backs.
                </li>
                <li>
                  You will learn to run serious equipment and develop skills that
                  translate into a career, not just a job.
                </li>
              </ul>

              <h5>What We&apos;re Looking For:</h5>
              <ul className="list-disc pl-6 space-y-1">
                <li>A valid WA driver&apos;s license and clean driving record.</li>
                <li>High school diploma or equivalent.</li>
                <li>
                  CPR certified (or willing to get certified with our help).
                </li>
                <li>
                  Ability to lift and move 75+ lbs, work on uneven ground, and stay
                  safe in all kinds of weather.
                </li>
                <li>
                  Strong communication, attention to detail, and willingness to
                  learn.
                </li>
                <li>
                  Previous tree care experience is great, but not required &mdash;
                  we&apos;ll train the right person.
                </li>
              </ul>

              <p>
                <strong>Safety First, Always:</strong> We follow ANSI, OSHA, and
                TCIA safety standards, and provide all the PPE and training you
                need. Weekly safety meetings keep everyone sharp, and we expect
                every crew member to look out for themselves and their teammates.
              </p>

              <p>
                <strong>Why Join Clifton Tree Service?</strong> Here, you&apos;re
                not just punching a clock. You&apos;re helping keep homes safe,
                caring for trees, and working outdoors in one of the most beautiful
                mountain towns in the country. We&apos;ll invest in your growth,
                give you real responsibility, and provide steady, year-round work
                (tree care in the warm months and snow removal in the winter). Most
                importantly, as our company continues to grow, you&apos;ll have the
                chance to grow right along with it &mdash; moving into climbing,
                leadership, or even management roles if that&apos;s where you want
                to take your career.
              </p>

              <p>
                If you want a job that challenges you, builds your skills, and keeps
                you outside in the fresh mountain air &mdash; this is it. Come join
                our crew!
              </p>
            </div>

            <Button href="/job-application">Apply Today</Button>
          </div>

          {/* Divider */}
          <div className="border-t border-borders my-8" />

          {/* Position 2: Arborist Climber */}
          <div className="mb-16">
            <h3 className="mb-4">
              Arborist Climber &mdash; Lead, Grow &amp; Thrive in the Mountains
            </h3>

            <div className="space-y-4 text-dark/80 leading-relaxed">
              <p>
                <strong>Job Summary:</strong> At Clifton Tree Service, our Arborist
                Climbers are the backbone of technical tree work. You&apos;ll be the
                one skillfully ascending and descending trees, running advanced
                equipment, and leading crews on projects that keep our mountain
                community safe and beautiful. This is a position for someone who
                thrives on challenge, loves working outdoors, and takes pride in
                their craft. You&apos;ll collaborate closely with clients, crew
                leads, and the office to ensure every job is safe, professional, and
                top-notch.
              </p>
              <p>
                If you&apos;re growth-minded, safety-driven, and ready to keep
                building your skills with a trusted, 5-star rated local company,
                this is the place to put down roots and climb higher.
              </p>

              <h5>What You&apos;ll Be Doing:</h5>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Climbing trees using modern techniques and equipment (DdRT/SRT,
                  aerial lift, bucket truck, or ladders).
                </li>
                <li>
                  Safely pruning, removing, and shaping trees to industry standards.
                </li>
                <li>
                  Leading a crew to complete projects as outlined in work orders
                  &mdash; from start to final cleanup.
                </li>
                <li>
                  Running equipment like aerial lifts, skid steers, stump grinders,
                  loaders, and chippers.
                </li>
                <li>
                  Communicating clearly with clients before, during, and after
                  projects (in person or via text/photos).
                </li>
                <li>
                  Inspecting trees for health issues, pests, or hazards.
                </li>
                <li>
                  Keeping tools sharp, equipment ready, and job sites cleaner than
                  we found them.
                </li>
                <li>
                  Supporting teammates, mentoring apprentices, and working
                  shoulder-to-shoulder with our grounds crew.
                </li>
                <li>
                  Upholding ANSI, OSHA, and TCIA safety standards at all times.
                </li>
              </ul>

              <h5>Why This Role Rocks:</h5>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  You&apos;ll work in some of the most scenic landscapes in
                  Washington, climbing among Ponderosa pines, Douglas firs, and
                  maples with mountain views all around.
                </li>
                <li>
                  Every day is different &mdash; from pruning backyard maples to
                  technical removals near homes, cabins, or power lines.
                </li>
                <li>
                  You&apos;ll run professional-grade gear and equipment, and keep
                  learning advanced climbing and rigging techniques.
                </li>
                <li>
                  You&apos;ll step into a leadership role &mdash; directing crew
                  members and taking ownership of project success.
                </li>
                <li>
                  You&apos;ll have a clear growth path: whether you want to sharpen
                  your climbing, move toward Crew Lead, or pursue ISA/TCIA
                  certifications, we&apos;ll invest in your future.
                </li>
              </ul>

              <h5>What We&apos;re Looking For:</h5>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  1-2 years of climbing experience (DdRT/SRT techniques preferred).
                </li>
                <li>
                  ISA Certified Arborist is a plus, but not required.
                </li>
                <li>
                  Valid WA driver&apos;s license and clean driving record.
                </li>
                <li>CPR certified (or willing to obtain).</li>
                <li>
                  Ability to lift and move 50+ lbs, work at heights, and adapt to
                  varying outdoor conditions.
                </li>
                <li>
                  Strong teamwork, leadership, and client communication skills.
                </li>
                <li>
                  Commitment to safety and professionalism on every job.
                </li>
              </ul>

              <p>
                <strong>Why Join Clifton Tree Service?</strong> This isn&apos;t just
                a job &mdash; it&apos;s a career in one of the most exciting,
                challenging, and rewarding industries out there. You&apos;ll be part
                of a crew that has fun, pushes each other to grow, and takes pride
                in doing excellent work for our community. We offer competitive pay,
                paid certifications, year-round employment (tree care in the warm
                months and snow removal in the winter), and the chance to grow with
                a company that&apos;s expanding fast.
              </p>

              <p>
                Most importantly, as Clifton Tree Service grows, you&apos;ll have
                the opportunity to grow with us &mdash; whether that means becoming
                a Crew Lead, Operations Manager, or pursuing advanced industry
                credentials.
              </p>

              <p>
                If you want to climb higher &mdash; literally and professionally
                &mdash; this is your chance.
              </p>
            </div>

            <Button href="/job-application">Apply Today</Button>
          </div>
        </div>
      </section>

      <CTACard />
    </>
  );
}
