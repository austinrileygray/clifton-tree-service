import type { Metadata } from "next";
import { InternalHero } from "@/components/InternalHero";
import { CTACard } from "@/components/CTACard";
import { WoodChipsForm } from "@/components/WoodChipsForm";

export const metadata: Metadata = {
  title: "Free Wood Chips | Clifton Tree Service",
  description:
    "Get free wood chips delivered to your property in Leavenworth, Lake Wenatchee, Plain, Cashmere, and surrounding areas. Fill out our form to get on the list.",
  alternates: {
    canonical: "/wood-chips",
  },
};

export default function WoodChipsPage() {
  return (
    <>
      <InternalHero
        eyebrow="Wood Chips"
        title="Need Wood Chips?"
        description="Fill out the form below to request a load of free wood chips dropped off at your property."
        breadcrumbs={[{ label: "Free Wood Chips" }]}
      />

      {/* Info Section */}
      <section className="pb-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <div className="bg-white rounded-medium p-8 max-md:p-6 mb-12">
            <h2 className="mb-4">But First...</h2>
            <p className="text-dark/70 leading-relaxed mb-6">
              Please read the information below carefully, to prepare for a
              load of wood chips to be dropped off at your property.
            </p>

            <h3 className="mb-3">Quality:</h3>
            <p className="text-dark/70 leading-relaxed mb-2">
              Due to the nature of our work, we cannot guarantee the
              &ldquo;kind&rdquo; of wood chips that will be delivered. Every
              truckload is different and may contain:
            </p>
            <ul className="list-disc pl-6 text-dark/70 leading-relaxed space-y-1 mb-6">
              <li>Wood chips</li>
              <li>Sticks</li>
              <li>Leaves</li>
              <li>Pine needles</li>
              <li>Various biological fill found in trees and shrubs</li>
            </ul>

            <h3 className="mb-3">Timeline:</h3>
            <p className="text-dark/70 leading-relaxed mb-2">
              We will do our best to get you a truckload of chips within a
              month, but we might not be able to because:
            </p>
            <ul className="list-disc pl-6 text-dark/70 leading-relaxed space-y-1 mb-6">
              <li>You live too far from where we work or are working</li>
              <li>Demand is too high</li>
              <li>It&apos;s the off-season</li>
            </ul>

            <h3 className="mb-3">What to Know Before Receiving Chips:</h3>
            <ol className="list-decimal pl-6 text-dark/70 leading-relaxed space-y-3 mb-6">
              <li>
                Make sure the drop site is big enough. No less than 8&apos;
                wide, and 15&apos; long, with room for the truck to maneuver.
                The chips will spill out on all sides, so make sure to
                barricade or move any delicate plants, pots, yard art, garden
                gnomes, etc., that might get buried.
              </li>
              <li>
                Make sure there aren&apos;t cars parked in the drop site during
                the day.
              </li>
              <li>
                Check for low overhead lines and tree branches that the drop
                box would hit as it&apos;s being raised. They can go up pretty
                high, about 20 feet.
              </li>
              <li>
                Leave a marker on the place where you want the chips dropped.
                This can be a tarp, a cone, or a six pack of beer.
              </li>
              <li>
                Include a secondary drop site in your description, in case the
                crew is not able to drop them at your first choice. (e.g.
                &ldquo;If you can&apos;t drop them in the driveway, drop them
                on the side of the road in front of the house.&rdquo;)
              </li>
              <li>
                Arborist trucks are heavy. If your driveway is thin enough, it
                could crack from the weight of a large truck. Any damage to
                your driveway or yard as a result of an arborist&apos;s truck
                is the responsibility of the property owner, not Clifton Tree
                Service.
              </li>
              <li>
                Clifton Tree Service is not liable for any damage to persons or
                property related to the delivery of wood chips or logs. Clifton
                Tree Service is not liable for fees, fines or penalties
                associated with any delivery of a load of wood chips.
              </li>
              <li>
                A typical load contains about 50% wood chips and 50% green,
                leafy material or pine needles. About 5% of the load is often
                unchipped brush, small sticks, and maybe a few scoops of dirt,
                gravel or trash. There is always a small amount of material at
                the end of a job that the chipper won&apos;t accept for one
                reason or another. In order to make this service viable, a
                small amount of random debris should be expected in each load.
                Just chuck it in your refuse bin.
              </li>
            </ol>

            <p className="text-dark/70 leading-relaxed">
              If you agree to the above, please fill out the form and know that
              we will do our best to get you a truckload of chips!
            </p>
          </div>

          {/* Form */}
          <WoodChipsForm />
        </div>
      </section>

      <CTACard />
    </>
  );
}
