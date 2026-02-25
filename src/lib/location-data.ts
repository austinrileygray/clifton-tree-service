export interface LocationData {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  heroTitle: string;
  distance: string;
  treeTypes: string[];
  commonIssues: string[];
  content: string;
  faqs: { question: string; answer: string }[];
}

export const LOCATION_DATA: LocationData[] = [
  {
    slug: "leavenworth",
    name: "Leavenworth",
    title: "Tree Service in Leavenworth, WA | Clifton Tree Service",
    metaDescription:
      "Professional tree removal, pruning, stump grinding, and wildfire mitigation in Leavenworth, WA. ISA Certified Arborist on staff. Licensed, bonded, insured. Free estimates.",
    heroTitle: "Tree Service in Leavenworth, WA",
    distance: "Based in Leavenworth",
    treeTypes: [
      "Ponderosa Pine",
      "Douglas Fir",
      "Western White Pine",
      "Grand Fir",
      "Quaking Aspen",
      "Black Cottonwood",
    ],
    commonIssues: [
      "Pine beetle infestations",
      "Wildfire risk in WUI zones",
      "Snow and ice damage",
      "Root rot from compacted soils",
      "Overcrowded forest stands",
    ],
    content: `<p>Clifton Tree Service is proud to call Leavenworth home. As a locally owned and operated tree care company based right here on River Road, we understand the unique challenges that come with maintaining trees in our Bavarian village and the surrounding forested landscape. Our crew drives these roads every day, and we know the terrain, the tree species, and the seasonal patterns that affect your property.</p>

<p>Leavenworth sits at approximately 1,170 feet elevation in the Wenatchee River valley, surrounded by towering Ponderosa pines, Douglas firs, and Western white pines. The beauty of our town depends on healthy, well-maintained trees, but that same forested setting creates real responsibilities for property owners. From wildfire preparedness to managing aging trees near structures, Leavenworth homeowners face decisions about their trees every season.</p>

<h3>Common Tree Challenges in Leavenworth</h3>

<p>One of the most pressing concerns for Leavenworth property owners is wildfire risk. Our town falls within the Wildland-Urban Interface (WUI), meaning homes are built in or near areas susceptible to wildfire. Creating defensible space around your home is not just good practice, it is often required by Chelan County fire codes. Our wildfire mitigation service includes thinning dense stands, limbing trees up to reduce ladder fuels, and removing dead or dying trees that could act as fire accelerants.</p>

<p>Pine beetle infestations have been a growing problem across Central Washington, and Leavenworth is no exception. Western pine beetles and mountain pine beetles target stressed Ponderosa pines, boring into the bark and disrupting the tree's ability to transport water and nutrients. If you notice pitch tubes on your pine trees, reddish-brown boring dust at the base, or needles turning from green to yellow to red, contact us immediately. Early detection and removal of infested trees can help protect the rest of your forest.</p>

<p>Heavy snow loads and ice storms are another seasonal reality in Leavenworth. Winter weather can snap branches, split trunks, and topple weakened trees onto roofs, power lines, and driveways. Our emergency tree service is available for storm damage response, and proactive pruning in the fall can reduce the risk of winter failures.</p>

<h3>Our Services in Leavenworth</h3>

<p>We offer a complete range of tree care services to Leavenworth residents and businesses. Tree removal is one of our most requested services, whether you need a single hazardous tree taken down near your home or an entire lot cleared for new construction. Our crew is trained in technical rigging and crane-assisted removals for trees in tight spaces or near structures.</p>

<p>Tree pruning and trimming keeps your trees healthy and looking their best. We follow ISA best practices for structural pruning, crown thinning, deadwood removal, and vista pruning. Regular maintenance extends the life of your trees and reduces the chance of branch failures during storms.</p>

<p>Stump grinding eliminates tripping hazards and unsightly stumps from your property. We grind stumps below grade so you can landscape over the area or prepare the site for new planting. Our equipment handles stumps of any size, from small ornamentals to large Ponderosa pines.</p>

<p>For homeowners concerned about wildfire, our wildfire mitigation service creates defensible space that meets Firewise USA standards. We work with you to develop a plan that protects your home while preserving the natural beauty of your property.</p>

<p>Whether you live in town near Front Street, up Ski Hill Drive, along the Icicle Road corridor, or out toward Chumstick Highway, Clifton Tree Service has you covered. We serve residential homes, vacation rentals, commercial properties, and HOAs throughout the Leavenworth area.</p>`,
    faqs: [
      {
        question: "How much does tree removal cost in Leavenworth?",
        answer:
          "Tree removal costs in Leavenworth typically range from $500 to $5,000 or more depending on the size of the tree, its location relative to structures, and accessibility. We provide free on-site estimates so you get an accurate price before any work begins.",
      },
      {
        question:
          "Do I need a permit to remove a tree in Leavenworth, WA?",
        answer:
          "Permit requirements depend on the size of the tree, your property's zoning, and whether the tree is within a critical area. The City of Leavenworth and Chelan County may require permits for certain removals. We can help you determine if a permit is needed and assist with the process.",
      },
      {
        question:
          "What is defensible space and do I need it in Leavenworth?",
        answer:
          "Defensible space is the area around your home where vegetation is managed to reduce wildfire risk. In Leavenworth and the surrounding WUI areas, creating defensible space is strongly recommended and may be required by local fire codes. We create Zone 1 (0-30 feet), Zone 2 (30-100 feet), and Zone 3 (100-200 feet) defensible space plans tailored to your property.",
      },
      {
        question:
          "How do I know if my pine trees have bark beetles?",
        answer:
          "Signs of bark beetle infestation include pitch tubes (small masses of resin) on the trunk, reddish-brown boring dust at the base of the tree, and needles fading from green to yellow to red. If you suspect bark beetles, call us for an assessment. Early removal of infested trees can help prevent spread to nearby healthy trees.",
      },
      {
        question:
          "Does Clifton Tree Service offer emergency tree removal in Leavenworth?",
        answer:
          "Yes, we provide emergency tree service for storm damage, fallen trees, and hazardous situations in Leavenworth and surrounding areas. Contact us at (509) 398-2840 for urgent situations. We respond as quickly as possible to keep your property safe.",
      },
    ],
  },
  {
    slug: "lake-wenatchee",
    name: "Lake Wenatchee",
    title: "Tree Service Lake Wenatchee, WA | Clifton Tree Service",
    metaDescription:
      "Expert tree removal, wildfire mitigation, and pruning services in Lake Wenatchee, WA. ISA Certified Arborist. 20 minutes from Leavenworth. Free estimates.",
    heroTitle: "Tree Service in Lake Wenatchee, WA",
    distance: "20 minutes from Leavenworth",
    treeTypes: [
      "Western Red Cedar",
      "Douglas Fir",
      "Ponderosa Pine",
      "Western Hemlock",
      "Engelmann Spruce",
      "Western Larch",
    ],
    commonIssues: [
      "Wildfire risk in heavily forested areas",
      "Windthrow from exposure near the lake",
      "Root damage from fluctuating water tables",
      "Dense understory creating fire ladders",
      "Storm damage from mountain weather",
    ],
    content: `<p>Lake Wenatchee is one of the most beautiful areas in all of Central Washington, and it is also one of the most heavily forested. Located approximately 20 minutes north of Leavenworth along Highway 207, the Lake Wenatchee area includes the communities around the lake itself, the state park, and the surrounding national forest land. Clifton Tree Service provides comprehensive tree care services to homeowners, cabin owners, and property managers throughout the Lake Wenatchee region.</p>

<p>The forests around Lake Wenatchee are dense and diverse, featuring Western red cedar, Douglas fir, Ponderosa pine, Western hemlock, Engelmann spruce, and Western larch. Many properties in this area were built among mature trees that are now 80 to 150 years old. While these trees provide shade, privacy, and natural beauty, they also create significant wildfire risk and can become hazardous as they age.</p>

<h3>Wildfire Mitigation Is Critical at Lake Wenatchee</h3>

<p>If there is one service that Lake Wenatchee property owners should prioritize, it is wildfire mitigation. The heavily forested landscape, combined with dry summer conditions, mountain winds, and limited road access, makes wildfire one of the most serious threats to homes in this area. The 2023 and 2024 fire seasons reinforced how quickly wildfires can threaten communities in the Lake Wenatchee corridor.</p>

<p>Our wildfire mitigation service creates defensible space around your home or cabin by thinning dense tree stands, removing dead and dying trees, limbing remaining trees up to 10 feet or higher, clearing brush and understory vegetation, and removing accumulated duff and needles from around structures. We follow Firewise USA guidelines and can help your community achieve or maintain Firewise recognition.</p>

<p>Many Lake Wenatchee properties are second homes or vacation cabins, which means owners are not always present to monitor tree health or respond to storm damage. We offer ongoing property management tree care, checking on your property seasonally and performing maintenance to keep your trees healthy and your home protected.</p>

<h3>Tree Removal and Pruning at Lake Wenatchee</h3>

<p>The large, mature trees around Lake Wenatchee sometimes need to come down. Whether a tree is dead, diseased, leaning toward your cabin, or simply too close to a structure, our crew handles removals of all sizes. Many Lake Wenatchee properties present access challenges, with steep terrain, limited road frontage, and proximity to the lake or neighboring structures. Our team is experienced in technical removals using rigging, crane assistance, and careful planning to take down trees safely in tight quarters.</p>

<p>Regular pruning is equally important in this environment. Crown thinning reduces wind resistance and helps trees withstand the strong winds that come off the lake and down the valleys. Deadwood removal eliminates falling branch hazards, and structural pruning on younger trees helps them develop strong, balanced canopies that resist storm damage.</p>

<h3>Storm Damage and Emergency Response</h3>

<p>Lake Wenatchee's mountain location means it is exposed to heavy snowfall, ice storms, and high winds. Storms can snap branches, split trunks, and topple trees onto roofs, driveways, and power lines. When that happens, our emergency tree service gets your property safe and accessible as quickly as possible. We work with your insurance company to document damage and provide detailed estimates for storm cleanup.</p>

<p>We also offer lot clearing for new construction and stump grinding to clean up after removals. Whether you are building a new home, improving your existing property, or maintaining your community's common areas, Clifton Tree Service is your trusted tree care partner at Lake Wenatchee.</p>`,
    faqs: [
      {
        question:
          "How important is wildfire mitigation for Lake Wenatchee properties?",
        answer:
          "Wildfire mitigation is critically important at Lake Wenatchee. The area is heavily forested with limited evacuation routes and is classified as high wildfire risk. Creating defensible space around your home can mean the difference between your property surviving a wildfire or being lost. We recommend all Lake Wenatchee property owners invest in professional wildfire mitigation.",
      },
      {
        question:
          "Can you do tree work on my Lake Wenatchee cabin if I'm not there?",
        answer:
          "Absolutely. Many of our Lake Wenatchee clients are seasonal residents or vacation homeowners. We can coordinate all work remotely, provide photo documentation before and after, and manage your property's tree care on an ongoing basis. Just give us a call or email to get started.",
      },
      {
        question:
          "How far is Lake Wenatchee from your base in Leavenworth?",
        answer:
          "Lake Wenatchee is approximately 20 minutes from our base in Leavenworth. We service the entire Lake Wenatchee area regularly and do not charge extra for travel to this location.",
      },
      {
        question:
          "What trees are most common around Lake Wenatchee?",
        answer:
          "The Lake Wenatchee area features a diverse mix of tree species including Western red cedar, Douglas fir, Ponderosa pine, Western hemlock, Engelmann spruce, and Western larch. Each species has unique care requirements, and our ISA Certified Arborist can help you understand the best approach for managing the trees on your property.",
      },
    ],
  },
  {
    slug: "plain-wa",
    name: "Plain",
    title: "Tree Service in Plain, WA | Clifton Tree Service",
    metaDescription:
      "Professional tree removal, pruning, and wildfire mitigation in Plain, WA. Serving large rural properties. ISA Certified Arborist. 15 minutes from Leavenworth. Free estimates.",
    heroTitle: "Tree Service in Plain, WA",
    distance: "15 minutes from Leavenworth",
    treeTypes: [
      "Ponderosa Pine",
      "Douglas Fir",
      "Grand Fir",
      "Western Larch",
      "Lodgepole Pine",
      "Black Cottonwood",
    ],
    commonIssues: [
      "Large properties with extensive tree maintenance needs",
      "Wildfire risk in rural forested settings",
      "Pine beetle damage in Ponderosa stands",
      "Overgrown lots needing clearing",
      "Aging trees near homes and outbuildings",
    ],
    content: `<p>Plain is a small, tight-knit community located about 15 minutes north of Leavenworth along the Chumstick Highway and Beaver Valley Road corridor. Known for its rural character, large properties, and stunning mountain views, Plain is home to families, ranchers, and outdoor enthusiasts who value the natural landscape. Clifton Tree Service provides expert tree care to Plain residents and property owners, helping them maintain safe, healthy, and beautiful properties in this forested setting.</p>

<p>Properties in Plain tend to be larger than those in town, often ranging from one to twenty acres or more. With that acreage comes significant tree management responsibility. Mixed conifer forests of Ponderosa pine, Douglas fir, Grand fir, Western larch, and Lodgepole pine cover much of the landscape, and many properties also have Black cottonwoods along creeks and waterways. Managing these forests takes knowledge, skill, and the right equipment, which is exactly what our team brings to every job.</p>

<h3>Managing Large Properties in Plain</h3>

<p>One of the biggest challenges for Plain property owners is managing the sheer volume of trees on their land. Dense forest stands compete for light, water, and nutrients, leading to stressed trees that are more susceptible to disease, insect attack, and windthrow. Forest thinning is one of the most impactful services we provide in the Plain area. By selectively removing competing trees and leaving the healthiest, most well-spaced specimens, we improve the overall health and resilience of your forest.</p>

<p>Forest thinning also plays a critical role in wildfire mitigation. Dense stands with continuous canopy cover and heavy understory vegetation create ideal conditions for wildfire to spread rapidly. Thinning breaks up fuel continuity, reduces the intensity of potential fires, and gives firefighters a better chance of protecting your property if a wildfire does occur. Our wildfire mitigation plans are tailored to each property, considering factors like slope, aspect, prevailing winds, access, and proximity to structures.</p>

<h3>Tree Removal for Rural Properties</h3>

<p>Tree removal on large rural properties comes with its own set of considerations. Fallen trees may need to be removed from pastures, fences, or access roads. Hazard trees near barns, shops, and outbuildings require careful assessment and removal. Large-diameter Ponderosa pines and Douglas firs need experienced crews with the right rigging equipment and training to bring them down safely.</p>

<p>Our team at Clifton Tree Service has the equipment and expertise to handle large-scale tree work in rural settings. We can process removed trees into firewood rounds if you want to keep the wood, or we can haul everything away through our site cleanup and wood hauling service. We work efficiently to minimize disruption to your property and daily routine.</p>

<h3>Pest and Disease Management</h3>

<p>Pine beetle infestations are a particular concern in the Plain area, where large stands of Ponderosa pine provide ample host material for Western pine beetles and mountain pine beetles. Our ISA Certified Arborist can assess your trees for signs of beetle activity and recommend a management plan that may include removing infested trees, thinning to reduce stand stress, and monitoring for future outbreaks.</p>

<p>Root rot, including Armillaria and laminated root rot, is another common issue in the mixed conifer forests around Plain. These fungal diseases spread through root contact between trees and can kill individual trees or weaken entire groups. We identify affected trees, recommend removal when necessary, and advise on replanting strategies that reduce the risk of reinfection.</p>

<p>Whether you need a single tree removed, a comprehensive forest management plan for your entire property, or anything in between, Clifton Tree Service is here to help. We understand the Plain community and the unique needs of rural property owners in this beautiful part of Chelan County.</p>`,
    faqs: [
      {
        question:
          "Do you service large properties in Plain, WA?",
        answer:
          "Yes, we regularly service large properties in the Plain area, from 1-acre residential lots to 20+ acre parcels. We have the equipment and crew to handle large-scale tree work including forest thinning, lot clearing, and multi-tree removals. Contact us for a free estimate on your property.",
      },
      {
        question:
          "How much does forest thinning cost in Plain?",
        answer:
          "Forest thinning costs depend on the density of the stand, the size of the trees, terrain, and accessibility. For most properties in Plain, thinning runs between $1,500 and $8,000 per acre depending on conditions. We provide free on-site assessments and detailed quotes.",
      },
      {
        question:
          "Can you remove trees near my barn or outbuildings in Plain?",
        answer:
          "Absolutely. We specialize in technical tree removals near structures. Our crew uses rigging, crane assistance when needed, and careful planning to safely remove trees near barns, shops, fences, and other structures without causing damage.",
      },
      {
        question:
          "Is wildfire risk a concern for Plain, WA properties?",
        answer:
          "Yes, wildfire risk is significant in the Plain area due to the rural, heavily forested landscape. Creating defensible space and thinning your forest reduces the chance of wildfire reaching your home and gives firefighters better options to protect your property. We offer comprehensive wildfire mitigation services tailored to Plain properties.",
      },
      {
        question:
          "How far is Plain from your base in Leavenworth?",
        answer:
          "Plain is approximately 15 minutes from our base in Leavenworth. We service the Plain area regularly and do not charge extra for travel to this location.",
      },
    ],
  },
  {
    slug: "cashmere-wa",
    name: "Cashmere",
    title: "Tree Service in Cashmere, WA | Clifton Tree Service",
    metaDescription:
      "Tree removal, pruning, stump grinding, and arborist services in Cashmere, WA. Fruit tree and conifer care specialists. ISA Certified. 15 minutes from Leavenworth. Free estimates.",
    heroTitle: "Tree Service in Cashmere, WA",
    distance: "15 minutes from Leavenworth",
    treeTypes: [
      "Apple Trees",
      "Cherry Trees",
      "Pear Trees",
      "Ponderosa Pine",
      "Douglas Fir",
      "Ornamental Maples",
      "Black Walnut",
    ],
    commonIssues: [
      "Aging orchard trees needing removal or care",
      "Fruit tree disease and pest management",
      "Conifers near residential properties",
      "Storm damage to mature shade trees",
      "Stump removal in developed lots",
    ],
    content: `<p>Cashmere is one of the most unique communities in Chelan County when it comes to tree care. Located about 15 minutes south of Leavenworth along Highway 2, Cashmere sits in the heart of Washington's apple country, where productive orchards have shaped the landscape for over a century. Today, Cashmere blends its agricultural heritage with growing residential neighborhoods, and the result is a community where fruit trees and conifers exist side by side, each requiring different care approaches.</p>

<p>Clifton Tree Service provides expert tree care to Cashmere residents and property owners, with specialized knowledge of both the orchard trees and native conifers that define the area. Whether you have an old apple tree that needs to come down, a row of Douglas firs crowding your home, or ornamental maples that need shaping, our ISA Certified Arborist and experienced crew deliver professional results.</p>

<h3>Fruit Tree Care and Removal in Cashmere</h3>

<p>Many Cashmere properties include remnant orchard trees, whether a few apple or cherry trees in the backyard or a small orchard on a larger parcel. These fruit trees require different care than conifers. Proper pruning promotes fruit production, maintains tree structure, and prevents disease. When fruit trees become too old, diseased, or damaged to be productive, removal and stump grinding give you back usable yard space.</p>

<p>Common fruit tree issues in Cashmere include fire blight in apple and pear trees, bacterial canker in cherry trees, and codling moth damage. While we are primarily a tree service company rather than a pest management company, our arborist can identify these issues during assessments and recommend appropriate next steps, whether that is targeted pruning, treatment, or removal.</p>

<h3>Residential Tree Care in Cashmere</h3>

<p>As Cashmere has grown, more homes have been built on land that was previously orchard or open field. Many of these newer neighborhoods have maturing landscape trees, Ponderosa pines along property borders, and Douglas firs that were left during development. As these trees grow, they can outgrow their space, interfere with power lines, shade gardens, or become hazardous during storms.</p>

<p>Our tree removal service handles trees of all sizes in residential settings. We understand the importance of protecting your home, landscaping, fences, and utilities during the removal process. Our crew uses rigging techniques and careful planning to bring down trees in tight spaces without causing collateral damage.</p>

<p>Regular pruning is essential for maintaining the health and appearance of your landscape trees. We offer structural pruning, crown reduction, deadwood removal, and clearance pruning for trees that are growing too close to structures or power lines. Well-maintained trees increase property value and reduce the risk of storm damage.</p>

<h3>Stump Grinding and Site Cleanup</h3>

<p>After a tree removal, the remaining stump can be an eyesore and a tripping hazard. Our stump grinding service removes stumps below grade, allowing you to plant grass, install landscaping, or prepare the area for other use. We handle stumps of any size, from small fruit tree stumps to large conifer stumps three feet or more in diameter.</p>

<p>Our site cleanup and wood hauling service ensures your property is left clean and tidy after any tree work. We chip branches, haul away debris, and rake the work area so you do not have to deal with the mess. If you want to keep the firewood, we can buck logs into rounds and stack them for you.</p>

<h3>Serving All of Cashmere</h3>

<p>Whether your property is in downtown Cashmere, along the Wenatchee River, up in the hills above town, or out in the surrounding rural areas, Clifton Tree Service is ready to help. We serve residential homeowners, commercial properties, and the Cashmere School District with reliable, professional tree care. Our base in Leavenworth is just 15 minutes away, so we can respond quickly to your needs and provide ongoing service throughout the year.</p>`,
    faqs: [
      {
        question:
          "Do you work on fruit trees in Cashmere?",
        answer:
          "Yes, we work on fruit trees including apple, cherry, pear, and other orchard species. We provide pruning to maintain tree health and structure, as well as removal and stump grinding for old or diseased fruit trees. Our arborist can assess your fruit trees and recommend the best course of action.",
      },
      {
        question:
          "How much does tree removal cost in Cashmere?",
        answer:
          "Tree removal costs in Cashmere vary based on the tree's size, species, location, and accessibility. Small fruit tree removals may start around $300, while large conifer removals can range from $1,500 to $5,000 or more. We provide free on-site estimates with clear, detailed pricing.",
      },
      {
        question:
          "Can you remove trees near power lines in Cashmere?",
        answer:
          "We can remove trees and branches near power lines, but work within the utility right-of-way may require coordination with Chelan County PUD. We handle the coordination and ensure all work is performed safely. Never attempt to trim trees near power lines yourself.",
      },
      {
        question:
          "How far is Cashmere from your base in Leavenworth?",
        answer:
          "Cashmere is approximately 15 minutes from our base in Leavenworth via Highway 2. We service the Cashmere area regularly and do not charge extra for travel to this location.",
      },
      {
        question:
          "Do you offer stump grinding in Cashmere?",
        answer:
          "Yes, we provide stump grinding services throughout Cashmere. We grind stumps below grade so you can landscape over the area. Our equipment handles stumps of any size, from small ornamental stumps to large conifer stumps.",
      },
    ],
  },
  {
    slug: "wenatchee",
    name: "Wenatchee",
    title: "Tree Service in Wenatchee, WA | Clifton Tree Service",
    metaDescription:
      "Professional tree removal, pruning, stump grinding, and arborist services in Wenatchee, WA. Urban tree care specialists. ISA Certified. 25 minutes from Leavenworth. Free estimates.",
    heroTitle: "Tree Service in Wenatchee, WA",
    distance: "25 minutes from Leavenworth",
    treeTypes: [
      "Ponderosa Pine",
      "Douglas Fir",
      "Norway Maple",
      "Silver Maple",
      "Green Ash",
      "Honey Locust",
      "Blue Spruce",
      "Ornamental Crabapple",
    ],
    commonIssues: [
      "Urban tree conflicts with infrastructure",
      "Trees interfering with power lines",
      "Root damage to sidewalks and foundations",
      "Storm damage to mature shade trees",
      "Diseased ornamental and landscape trees",
    ],
    content: `<p>Wenatchee is the largest city in Chelan County and the commercial hub of North Central Washington. With a population of over 34,000 in the city and surrounding area, Wenatchee has a diverse urban tree canopy that includes everything from native Ponderosa pines on the hillsides to ornamental maples, ashes, and flowering trees along residential streets. Clifton Tree Service provides professional tree care to Wenatchee homeowners, businesses, property managers, and HOAs, bringing the same expertise and attention we are known for in Leavenworth to the Wenatchee Valley.</p>

<p>Our base in Leavenworth is approximately 25 minutes from Wenatchee via Highway 2, and we service the entire Wenatchee area regularly. Whether you are in the Sunnyslope neighborhood, near Wenatchee High School, along the riverfront, in the Western hills, or anywhere in between, our crew can be on site quickly to assess your trees and provide the care they need.</p>

<h3>Urban Tree Care in Wenatchee</h3>

<p>Tree care in an urban setting like Wenatchee presents different challenges than working in the forested areas closer to Leavenworth. Trees in Wenatchee often grow near homes, fences, power lines, sidewalks, and neighboring properties, which means every removal and pruning job requires careful planning and precision. Our crew is trained in technical tree work, including rigging, crane-assisted removals, and bucket truck operations, so we can handle even the most complex urban tree situations safely.</p>

<p>Wenatchee's street trees and residential shade trees include species like Norway maple, Silver maple, Green ash, Honey locust, and Blue spruce. These species have different growth habits, disease susceptibilities, and pruning needs than the conifers that dominate the Leavenworth area. Our ISA Certified Arborist understands the care requirements of each species and tailors our approach accordingly.</p>

<h3>Tree Removal in Wenatchee</h3>

<p>Tree removal in urban Wenatchee often involves trees that are close to structures, utility lines, or other trees. A large Silver maple growing against a house foundation, a Ponderosa pine towering over a roof, or a dead ash tree leaning toward a fence all require skilled removal techniques to avoid damage. We use sectional dismantling, rigging, and when needed, crane assistance to control every piece of the tree as it comes down.</p>

<p>We also handle large-scale removals for development projects, commercial properties, and public spaces in Wenatchee. If you are clearing a lot for new construction, removing hazardous trees from a parking lot, or managing trees in a park or common area, we have the capacity and equipment to get the job done efficiently.</p>

<h3>Pruning and Maintenance for Wenatchee Properties</h3>

<p>Regular pruning is the foundation of a healthy urban tree canopy. In Wenatchee, pruning needs vary by species and situation. Street trees may need clearance pruning to maintain sight lines and pedestrian clearance. Shade trees benefit from crown thinning and deadwood removal. Young trees need structural pruning to develop strong branch architecture that resists future storm damage.</p>

<p>We also provide hazard tree assessments for Wenatchee properties. If you are concerned about a tree's health or structural integrity, our arborist can perform a thorough evaluation and provide a written report with recommendations. This service is particularly valuable for property managers, real estate transactions, and insurance claims.</p>

<h3>Stump Grinding and Complete Site Cleanup</h3>

<p>After removing trees in Wenatchee's residential neighborhoods and commercial areas, a clean finished product matters. Our stump grinding service removes stumps below grade for a smooth, level surface. Our site cleanup crew chips all branches, rakes the area, and hauls away all debris. We treat your property with respect and leave it looking better than we found it.</p>

<p>Clifton Tree Service is licensed (CLIFTTS765MN), bonded, and fully insured. We carry comprehensive liability insurance and workers' compensation coverage, giving you peace of mind when we are working on your Wenatchee property. Contact us today for a free estimate on any tree service need in Wenatchee.</p>`,
    faqs: [
      {
        question:
          "Do you service the entire Wenatchee area?",
        answer:
          "Yes, we provide tree services throughout Wenatchee and the surrounding area, including Sunnyslope, Western Wenatchee, East Wenatchee (across the river), and the South Wenatchee neighborhoods. Our base in Leavenworth is 25 minutes away, and we work in Wenatchee regularly.",
      },
      {
        question:
          "Can you remove large trees near houses in Wenatchee?",
        answer:
          "Yes, urban tree removal near structures is one of our specialties. We use technical rigging, sectional dismantling, and crane-assisted removal when necessary to safely take down trees in tight spaces near homes, garages, fences, and utility lines. Our crew is trained for complex urban removals.",
      },
      {
        question:
          "How much does tree pruning cost in Wenatchee?",
        answer:
          "Tree pruning costs in Wenatchee typically range from $200 to $1,500 per tree depending on the species, size, condition, and scope of work needed. We provide free estimates and can often prune multiple trees in one visit for better value.",
      },
      {
        question:
          "Do you offer commercial tree services in Wenatchee?",
        answer:
          "Yes, we serve commercial properties, property management companies, HOAs, and municipal clients in Wenatchee. We can handle large-scale tree work, ongoing maintenance contracts, and emergency response for commercial and multi-family properties.",
      },
      {
        question:
          "Are you licensed and insured for tree work in Wenatchee?",
        answer:
          "Yes, Clifton Tree Service is fully licensed (WA contractor license CLIFTTS765MN), bonded, and insured with comprehensive general liability and workers' compensation coverage. We are also members of TCIA and have an ISA Certified Arborist on staff.",
      },
    ],
  },
  {
    slug: "peshastin",
    name: "Peshastin",
    title: "Tree Service in Peshastin, WA | Clifton Tree Service",
    metaDescription:
      "Professional tree removal, pruning, and wildfire mitigation in Peshastin, WA. ISA Certified Arborist. Only 10 minutes from Leavenworth. Free estimates.",
    heroTitle: "Tree Service in Peshastin, WA",
    distance: "10 minutes from Leavenworth",
    treeTypes: [
      "Ponderosa Pine",
      "Douglas Fir",
      "Oregon White Oak",
      "Quaking Aspen",
      "Black Cottonwood",
      "Apple Trees",
    ],
    commonIssues: [
      "Wildfire risk on south-facing slopes",
      "Pine beetle infestations",
      "Dry site stress on Ponderosa pines",
      "Aging fruit trees from historic orchards",
      "Trees near rural homes and outbuildings",
    ],
    content: `<p>Peshastin is a small community located along Highway 2 approximately 10 minutes east of Leavenworth. Nestled between the Wenatchee River and the surrounding hillsides, Peshastin combines the quiet charm of a rural community with convenient access to Leavenworth and Wenatchee. Clifton Tree Service proudly serves Peshastin homeowners with the same professional tree care we provide throughout the Upper Wenatchee Valley.</p>

<p>The landscape around Peshastin transitions from the wetter mixed conifer forests near Leavenworth to the drier Ponderosa pine and Douglas fir woodlands of the eastern Cascades foothills. This transition zone creates unique tree care needs. Ponderosa pines dominate the hillsides above town, while the valley floor supports a mix of cottonwoods along the river, remnant orchard trees from Peshastin's fruit-growing heritage, and landscape trees around homes and businesses.</p>

<h3>Wildfire Mitigation in Peshastin</h3>

<p>Wildfire is a serious concern for Peshastin residents, particularly those living on or near the south-facing hillsides above the community. These dry, pine-covered slopes are prone to fast-moving grass and brush fires that can quickly climb into the tree canopy. The 2012 Peavine fire and subsequent fire events in the area have underscored the importance of wildfire preparedness for every property in the Peshastin corridor.</p>

<p>Our wildfire mitigation service helps Peshastin homeowners create defensible space that meets Firewise USA standards. We thin dense Ponderosa pine stands to reduce canopy continuity, limb trees up to break the ladder fuel connection between ground vegetation and tree crowns, remove dead trees and brush that could accelerate fire spread, and clean up accumulated needle duff and debris around structures. A well-maintained defensible space gives your home a fighting chance during a wildfire event.</p>

<h3>Tree Removal and Pruning in Peshastin</h3>

<p>Whether you have a dead Ponderosa pine leaning toward your home, an old apple tree that has outlived its productive years, or a cottonwood along the river that is dropping branches, our crew can handle the removal safely and efficiently. We serve properties throughout the Peshastin area, from homes along the highway to rural parcels up on the bench lands.</p>

<p>Pruning is especially important for the Ponderosa pines that are common in Peshastin. Crown cleaning removes dead, dying, and crossing branches. Crown raising lifts the lower canopy to reduce fire ladder potential and improve clearance under the tree. Vista pruning selectively opens views while preserving the tree's health and structure. These pruning techniques keep your Ponderosa pines healthy, safe, and beautiful for decades to come.</p>

<h3>Pine Beetle Management</h3>

<p>The dry conditions in the Peshastin area can stress Ponderosa pines, making them vulnerable to bark beetle attack. Western pine beetles target weakened trees, and an infestation can kill a tree within weeks. Signs include pitch tubes on the bark, boring dust at the base, and needles turning from green to a faded yellow-green, then red. If you notice these signs on your trees, contact us promptly. Removing infested trees before beetles emerge and spread to neighboring trees is the most effective management strategy.</p>

<p>Our ISA Certified Arborist can assess your pine trees, identify early signs of beetle activity, and develop a management plan that protects the healthy trees on your property. Thinning overly dense stands reduces competition stress and makes remaining trees more resilient against beetle attack.</p>

<p>Clifton Tree Service is just 10 minutes away from Peshastin, making us one of the closest professional tree services to your community. We respond quickly, provide fair pricing, and deliver quality work that keeps your property safe and looking great. Call us at (509) 398-2840 for a free estimate.</p>`,
    faqs: [
      {
        question:
          "How close is Clifton Tree Service to Peshastin?",
        answer:
          "Our base in Leavenworth is only about 10 minutes from Peshastin along Highway 2. We service the Peshastin area regularly and can respond quickly to both scheduled work and emergency situations.",
      },
      {
        question:
          "Is wildfire a major risk in Peshastin?",
        answer:
          "Yes, wildfire risk is significant in Peshastin, especially for properties on or near the south-facing hillsides. The dry Ponderosa pine forests and grass-covered slopes are prone to fire. Creating defensible space around your home is one of the most important investments you can make as a Peshastin property owner.",
      },
      {
        question:
          "Do you remove old orchard trees in Peshastin?",
        answer:
          "Yes, we remove old, diseased, or unproductive orchard trees including apple, cherry, and pear trees. We also grind the stumps so you can replant or landscape the area. Many Peshastin properties have remnant orchard trees that have reached the end of their useful life.",
      },
      {
        question:
          "What should I do if I think my pine trees have beetles?",
        answer:
          "Contact us as soon as possible for an assessment. Look for pitch tubes (small resin masses) on the trunk, boring dust at the base, and needles changing color. Early removal of infested trees is the best way to prevent beetles from spreading to nearby healthy trees. Our arborist can evaluate your trees and recommend a plan.",
      },
    ],
  },
  {
    slug: "dryden",
    name: "Dryden",
    title: "Tree Service in Dryden, WA | Clifton Tree Service",
    metaDescription:
      "Expert tree removal, pruning, and stump grinding in Dryden, WA. ISA Certified Arborist. Only 8 minutes from Leavenworth. Licensed, bonded, insured. Free estimates.",
    heroTitle: "Tree Service in Dryden, WA",
    distance: "8 minutes from Leavenworth",
    treeTypes: [
      "Ponderosa Pine",
      "Douglas Fir",
      "Black Cottonwood",
      "Quaking Aspen",
      "Apple Trees",
      "Ornamental Trees",
    ],
    commonIssues: [
      "Mixed forest management on rural lots",
      "Trees near the Wenatchee River and Peshastin Creek",
      "Wildfire risk on dry hillsides",
      "Storm-damaged trees blocking access",
      "Cottonwood management near water",
    ],
    content: `<p>Dryden is a quiet, rural community located along Highway 2 between Leavenworth and Cashmere, approximately 8 minutes east of our Leavenworth base. Situated at the confluence of Peshastin Creek and the Wenatchee River, Dryden is surrounded by a diverse landscape of conifer-covered hillsides, riparian corridors lined with cottonwoods and aspens, and pockets of remnant orchard land. Clifton Tree Service provides comprehensive tree care services to Dryden property owners, helping them manage their trees safely and responsibly.</p>

<p>Despite its small size, Dryden has a varied tree population that reflects its position in the transition zone between the wetter western Cascades and the drier eastern foothills. Ponderosa pines and Douglas firs dominate the uplands, while Black cottonwoods and willows line the riverbanks and creek bottoms. Many Dryden properties also feature ornamental and landscape trees planted around homes, as well as remnant fruit trees from the area's agricultural past.</p>

<h3>Tree Removal in Dryden</h3>

<p>Tree removal is one of our most common services in the Dryden area. Large Ponderosa pines near homes, dead Douglas firs leaning over driveways, and declining cottonwoods along property boundaries all present removal needs. Our crew handles these jobs with the skill and equipment needed to work safely in both rural and semi-rural settings.</p>

<p>Cottonwood trees along the Wenatchee River and Peshastin Creek deserve special mention. Black cottonwoods are fast-growing trees that can reach impressive size, often exceeding 100 feet in height and 3 feet in diameter. While they provide valuable habitat and shade, cottonwoods are also known for brittle wood that breaks easily in wind and ice storms. Their aggressive root systems can infiltrate septic systems and foundations. When cottonwoods become problematic, removal is often the best option, and our crew has extensive experience taking down large cottonwoods safely.</p>

<h3>Pruning and Maintenance</h3>

<p>Regular pruning keeps your trees healthy, attractive, and safe. In Dryden, we commonly perform crown cleaning to remove dead and broken branches, crown thinning to reduce wind resistance and improve light penetration, and clearance pruning to keep branches away from roofs, power lines, and driveways. We also prune young trees to develop strong structure and reduce the chance of failures as they mature.</p>

<p>For the Ponderosa pines that are so common in the Dryden area, proper pruning also supports wildfire mitigation efforts. Raising the crown by removing lower branches eliminates ladder fuels that can carry ground fire into the tree canopy. This simple maintenance step, combined with clearing brush and debris from around the base of trees, significantly reduces wildfire risk.</p>

<h3>Wildfire Preparedness in Dryden</h3>

<p>Dryden's location along the Highway 2 corridor means that fire resources can reach the community relatively quickly, but the dry, forested hillsides above town still present genuine wildfire risk. We encourage all Dryden property owners to maintain defensible space around their homes. Our wildfire mitigation service creates the fuel breaks and thinned areas that reduce fire intensity and give your home the best chance of surviving a wildfire event.</p>

<h3>Stump Grinding and Cleanup</h3>

<p>After any tree removal, we offer stump grinding to eliminate the remaining stump below ground level. This allows you to mow over the area, plant new trees, or install landscaping. We also provide complete site cleanup, chipping branches, raking debris, and hauling away all material so your property looks clean and well-maintained when we leave.</p>

<p>Being just 8 minutes from Dryden, Clifton Tree Service can be on your property quickly for estimates, scheduled work, and emergency response. We take pride in being a local company that our neighbors trust with their trees. Call us today at (509) 398-2840 or fill out our online form for a free estimate.</p>`,
    faqs: [
      {
        question:
          "How far is Dryden from Clifton Tree Service?",
        answer:
          "Dryden is only about 8 minutes from our base in Leavenworth, making us one of the closest professional tree services available. We service Dryden regularly and can respond quickly to your tree care needs.",
      },
      {
        question:
          "Can you remove large cottonwood trees in Dryden?",
        answer:
          "Yes, we have extensive experience removing large cottonwood trees. Cottonwoods can be challenging due to their size, brittle wood, and often difficult locations near water. Our crew uses proper rigging and felling techniques to take down even the largest cottonwoods safely.",
      },
      {
        question:
          "Do you handle storm damage cleanup in Dryden?",
        answer:
          "Yes, we provide emergency tree service for storm damage in Dryden and surrounding areas. If a tree has fallen on your home, blocked your driveway, or is threatening your property, call us at (509) 398-2840 and we will respond as quickly as possible.",
      },
      {
        question:
          "What tree services do you offer in Dryden?",
        answer:
          "We offer all of our services in Dryden, including tree removal, tree pruning and trimming, stump grinding, wildfire mitigation, emergency tree service, site cleanup and wood hauling, lot clearing, hazard tree assessment, plant healthcare, and tree assessment and consulting.",
      },
    ],
  },
  {
    slug: "chelan-county",
    name: "Chelan County",
    title: "Tree Service Chelan County, WA | Clifton Tree Service",
    metaDescription:
      "Professional tree removal, wildfire mitigation, and arborist services across Chelan County, WA. ISA Certified Arborist. Based in Leavenworth. Licensed, bonded, insured.",
    heroTitle: "Tree Service Across Chelan County, WA",
    distance: "Serving all of Chelan County",
    treeTypes: [
      "Ponderosa Pine",
      "Douglas Fir",
      "Western Red Cedar",
      "Grand Fir",
      "Western Larch",
      "Engelmann Spruce",
      "Black Cottonwood",
      "Oregon White Oak",
    ],
    commonIssues: [
      "Wildfire risk across forested communities",
      "Bark beetle epidemics in pine forests",
      "Storm and snow damage throughout the county",
      "Root rot in mixed conifer stands",
      "Urban tree management in population centers",
    ],
    content: `<p>Chelan County covers over 2,900 square miles of some of the most spectacular landscape in Washington State, from the crest of the Cascade Range to the dry shrub-steppe of the Columbia Plateau. Within this vast county, diverse forests of conifers, hardwoods, and riparian trees support wildlife, protect watersheds, provide recreation, and create the scenic beauty that draws residents and visitors alike. Clifton Tree Service is proud to serve property owners across Chelan County with professional, certified tree care services.</p>

<p>Based in Leavenworth, we have deep roots in Chelan County. Our crew works throughout the Upper Wenatchee Valley, including Leavenworth, Lake Wenatchee, Plain, Peshastin, and Dryden. We also serve Cashmere, Wenatchee, and the surrounding areas. Our service area extends to communities and properties across the county where our expertise in mountain tree care is needed.</p>

<h3>Tree Species Across Chelan County</h3>

<p>Chelan County's elevation range, from under 700 feet near the Columbia River to over 9,000 feet at the Cascade crest, supports an extraordinary diversity of tree species. In the lower valleys and on south-facing slopes, Ponderosa pines and Oregon white oaks dominate. At mid-elevations, Douglas fir, Grand fir, and Western larch form dense mixed forests. Higher up, Engelmann spruce, subalpine fir, and Western white pine take over. In riparian areas throughout the county, Black cottonwoods, red alders, and willows line the waterways.</p>

<p>This diversity means that tree care in Chelan County requires broad knowledge and adaptable skills. A Ponderosa pine on a dry south-facing slope in Peshastin needs very different care than a Western red cedar in a moist draw near Lake Wenatchee. Our ISA Certified Arborist and experienced crew understand these differences and provide species-appropriate care for every tree we work on.</p>

<h3>Wildfire Mitigation Across the County</h3>

<p>Wildfire is the defining natural hazard of Chelan County. The county has experienced numerous significant wildfire events in recent decades, including fires that have threatened or destroyed homes in multiple communities. The Chelan County Community Wildfire Protection Plan identifies wildfire risk reduction as a top priority for the county, and Clifton Tree Service is proud to be part of the solution.</p>

<p>We provide wildfire mitigation services to homeowners, communities, and organizations throughout Chelan County. Our work includes creating defensible space around structures, thinning dense forest stands to reduce fire intensity, removing dead and diseased trees that could serve as fire accelerants, and developing property-specific wildfire preparedness plans. We also support Firewise USA community programs by helping neighborhoods achieve and maintain their Firewise recognition.</p>

<h3>County-Wide Tree Services</h3>

<p>Wherever you are in Chelan County, we bring the same professional standards to every job. Our comprehensive service offerings include tree removal of any size and complexity, from single residential trees to multi-acre lot clearing. We provide expert pruning and trimming that follows ISA best practices. Our stump grinding service eliminates stumps of any size. Emergency tree service gets your property safe after storms and other events.</p>

<p>We also provide specialized services including hazard tree assessments with written arborist reports, plant healthcare for disease and pest management, and tree assessment and consulting for property owners who want professional guidance on managing their trees. Our lot clearing service prepares sites for construction, and our cleanup and wood hauling service leaves your property spotless after any tree work.</p>

<h3>Why Choose a Local Chelan County Tree Service</h3>

<p>Hiring a tree service that is based in Chelan County matters. We know the local tree species, understand the regional climate and its effects on tree health, and are familiar with Chelan County regulations and permit requirements. We have working relationships with local utilities, fire districts, and county agencies. We are invested in this community because it is our home.</p>

<p>Clifton Tree Service is licensed in Washington State (CLIFTTS765MN), bonded, and carries comprehensive liability insurance and workers' compensation coverage. We are members of the Tree Care Industry Association (TCIA) and have an ISA Certified Arborist on staff. Whether your property is in Leavenworth, Wenatchee, Lake Wenatchee, Cashmere, or anywhere else in Chelan County, we are ready to help you care for your trees.</p>`,
    faqs: [
      {
        question:
          "What areas in Chelan County does Clifton Tree Service cover?",
        answer:
          "We serve the entire Upper Wenatchee Valley including Leavenworth, Lake Wenatchee, Plain, Peshastin, Dryden, Cashmere, and Wenatchee, as well as other communities throughout Chelan County. Contact us to confirm service availability for your specific location.",
      },
      {
        question:
          "Is Clifton Tree Service licensed to work in Chelan County?",
        answer:
          "Yes, we hold a valid Washington State contractor license (CLIFTTS765MN), are bonded, and carry comprehensive general liability insurance and workers' compensation coverage. We are fully licensed and insured to perform tree work throughout Chelan County.",
      },
      {
        question:
          "What is the biggest tree care concern in Chelan County?",
        answer:
          "Wildfire risk is the most significant tree care concern across Chelan County. The county's forested landscape, dry summer climate, and growing Wildland-Urban Interface make wildfire preparedness essential for every property owner. Creating defensible space and maintaining healthy, thinned forests are the most effective steps you can take.",
      },
      {
        question:
          "Do you provide free estimates for Chelan County properties?",
        answer:
          "Yes, we provide free on-site estimates for all tree services throughout our Chelan County service area. Our arborist will visit your property, assess your trees, and provide a detailed written estimate with clear pricing and scope of work.",
      },
      {
        question:
          "Can Clifton Tree Service help my community become Firewise recognized?",
        answer:
          "Yes, we support Firewise USA community programs in Chelan County. We can help your neighborhood develop a wildfire action plan, perform community-wide fuel reduction work, and provide the professional tree care services needed to meet Firewise recognition criteria.",
      },
    ],
  },
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATION_DATA.find((location) => location.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return LOCATION_DATA.map((location) => location.slug);
}
