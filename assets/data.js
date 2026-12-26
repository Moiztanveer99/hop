// Set HOP's WhatsApp number here (country code, no + or spaces). Empty = buttons open Instagram instead.
window.WHATSAPP = '923340249622';
window.INSTAGRAM = 'https://www.instagram.com/hop_marketing.agency/';

// Services: [title, description, [what's included]].
window.SERVICES = [["Social media management", "We run your Instagram, Facebook and TikTok end to end: strategy, calendars, captions, posting and replies.", ["Content strategy", "Monthly calendars", "Community management", "Monthly reports"]], ["Content production", "Photo and video shoots that make people stop scrolling, from product close-ups to trend-led reels.", ["Product & food photography", "In-store shoots", "Reels & short-form", "Cinematic video"]], ["Performance marketing", "Meta ads that bring real customers: WhatsApp chats, leads, website sales and local footfall.", ["WhatsApp & lead ads", "Sales & traffic campaigns", "Hyper-local targeting", "Weekly optimisation"]], ["Influencer & PR", "Creators, bloggers and events that put your brand in front of audiences who already trust them.", ["Influencer collaborations", "Blogger campaigns", "Launch events", "Mall & brand activations"]], ["Brand launches", "Taking new brands from nothing to noticed: setup, teasers and a launch month built for momentum.", ["Meta Business setup", "Google Business Profile", "Teaser campaigns", "Launch-day hype"]], ["Branding & reputation", "The details that make a brand look established: identity, profiles, reviews and LinkedIn.", ["Logo & identity", "Profile clean-ups", "Google & Facebook reviews", "LinkedIn management"]]];

// Client case studies. Results are shown as percentages/growth so client spend can't be worked out.
// Client logo: put a square JPG at assets/clients/<slug>.jpg. Without it, the first letter is shown.
// Campaign images: put files in assets/work/<slug>/ and list them in images, e.g. images:['1.jpg','2.jpg'].
// Logo wall: every brand HOP has worked with (logo file = assets/clients/<slug>.jpg).
window.BRANDS = [['snapchick','Snapchick'],['shaino-italia','Shaino Italia'],['farzan','Farzan Sweets & Bakers'],['amour','Amour Live Bakery & Café'],['a1-peshawari','A1 Peshawari Chapli Kabab & BBQ'],['slice-88','Slice 88'],['little-sunshine','Little Sunshine Play Studio'],['pizza-wing','Pizza Wing'],['home-brew','Home Brew'],['born-hungry','Born Hungry'],['panwaari','Panwaari'],
  ['coffee-den','Coffee Den'],['rosano','Rosano'],['luxus-salon','Luxus Salon & Spa'],['horizon-travels','Horizon Travels'],['al-wadood','Al-Wadood Fabrics'],['de-lawrence','De Lawrence'],['agha-juice','Agha Juice'],['cotton-dimples','Cotton Dimples'],['caesars-pizza',"Caesar's Pizza"],['expressions-cakery','Expressions Cakery']];

// Creator network: Instagram handles of influencers HOP works with.
window.CREATORS_TOTAL = '1,000+';
window.CREATORS = ['darakhshankhan_','qeeratmahad_','maheenobaid','aimanzamanofficial','hazeehra_','izmah.ahmed','alishbakhan.___','inayakhan0fficial','blinkingvibes','eshaayazhussainofficial','taliajann','exploringsisters._','anum_nadeemm','maaairakhan','saba_maaz123','manahilhameed__','khushimaheen_13','rahatghaniofficial','_meandshe','mayurikumariofficial','fizzartisticc','shanza.murtaza','justharmain','thenidawajid','rabeecakhan','hafsa._.khan1','moiztanveer99'];

window.CASES = [
  {slug:'amour', industry:'Food & café', images:[], name:'Amour Live Bakery & Café', tag:'Bakery & café', place:'Clifton, Karachi', when:'Apr 2026 – present',
   hero:["16x", "monthly Instagram reach, May to August"],
   summary:'A quiet storefront turned into one of Karachi\'s most-talked-about live bakeries.',
   challenge:'Amour had a beautiful product and a "baked live" promise, but daily Instagram reach was in single digits and almost nobody outside the neighbourhood knew it existed.',
   approach:['Rebuilt the feed around one idea: "Fresh. Warm. Baked live."','Product, in-kitchen and cinematic shoots every month','Local food bloggers and creators brought in to widen reach','Seasonal pushes for Mother\'s Day, Eid, Father\'s Day and 14 August','Five Meta ad campaigns across conversion, traffic, sales and engagement'],
   results:[["16x", "monthly reach, May to August"], ["+255%", "reach, June to August"], ["+35%", "Instagram followers, all organic"], ["2.76%", "average ad click-through rate"], ["5 of 5", "top posts were reels"], ["137%", "one reel vs the 4 months before it combined"]],
   highlight:"One Independence Day teaser reel out-reached the previous four months of organic content combined, by 37%.",
   services:['Content shoots','Reels','Influencers','Meta ads','Community management']},
  {slug:'home-brew', industry:'Food & café', images:[], name:'Home Brew', tag:'Coffee shop', place:'Gulshan-e-Maymar, Karachi', when:'Dec 2025 – Feb 2026, May – Aug 2026',
   hero:["+167%", "daily interactions in round two"],
   summary:'Two engagements that more than doubled the daily pace of engagement for a neighbourhood coffee shop.',
   challenge:'A cosy local cafe competing for attention with bigger chains, needing steady footfall and a reason for people across Karachi to visit.',
   approach:['92 posts across two engagements: photos, reels and carousels','Funny, relatable cafe reels built for discovery','Product launches like the Berrylicious Choco Cup and seasonal offers','Meta ads for leads, WhatsApp chats, website traffic and broad awareness','Every Instagram post mirrored to Facebook for a second audience'],
   results:[["+167%", "daily interactions"], ["+52%", "daily content views"], ["+23%", "posting pace"], ["+26%", "Facebook Page fans"], ["16x", "reach of the viral reel vs an average post"], ["2.7x", "engagement pace, round two vs round one"]],
   highlight:"One funny reel about a \"suspicious\" matcha order reached 16 times more people than an average post, with zero ad spend behind it.",
   services:['Social management','Reels','Product launches','Meta ads']},
  {slug:'shaino-italia', industry:'Interiors', images:[], name:'Shaino Italia', tag:'Interiors & finishes', place:'Karachi', when:'Jul – Dec 2026',
   hero:["93%", "of enquiries came from our lead ads"],
   summary:'A full digital takeover that turned a cluttered profile into a premium brand and a steady lead machine.',
   challenge:'Years of old posts made the brand look dated, there was no LinkedIn presence for trade buyers, and paid ads weren\'t bringing in real enquiries.',
   approach:['Designed a new logo and archived 550 outdated posts','Directed 8 professional shoots of finishes and finished projects','Published 80 posts and 17 reels, plus 19 LinkedIn posts','Ran lead and awareness ads with 7 ad-only creatives','Updated Google Business and collected new Google and Facebook reviews'],
   results:[["93%", "of enquiries from lead ads"], ["86%", "of lead chats from one October campaign"], ["17%", "lower cost per lead on the best campaign"], ["100%", "profile refresh: new logo and clean feed"], ["2", "new channels: LinkedIn and Google reviews"], ["8", "professional content shoots"]],
   highlight:"The October broad-audience campaign delivered 86% of all lead chats at a cost per lead 17% below the average.",
   services:['Brand identity','Content shoots','Lead ads','LinkedIn','Reputation']},
  {slug:'born-hungry', industry:'Food & café', images:[], name:'Born Hungry', tag:'Dessert cart', place:'DHA Phase 6, Karachi', when:'Launch, Jun 2026',
   hero:["74%", "of messages were ready-to-buy location requests"],
   summary:'A launch month built to put a brand-new dessert cart on the map in DHA.',
   challenge:'A premium dessert cart with no following, no footfall and a price point that needed to be justified before anyone tasted it.',
   approach:['Guerrilla "coming soon" teasers to build mystery before launch','High-end product photography and cinematic reels','Influencer content to borrow local trust','Hyper-local ads in a tight radius around Bukhari Commercial','A direct-message campaign to turn interest into location requests'],
   results:[["74%", "of DMs asked for the cart’s location"], ["63%", "of launch content was reels"], ["3", "platforms launched: Instagram, Facebook, TikTok"], ["4", "targeted ad campaigns in one month"], ["100%", "new audience: built from zero"]],
   highlight:"Three out of four people who messaged in the first month were asking exactly where to find the cart.",
   services:['Launch campaign','Food photography','Influencers','Hyper-local ads']},
  {slug:'little-sunshine', industry:'Family & kids', images:[], name:'Little Sunshine Play Studio', tag:'Kids\' play studio', place:'KAECHS, Karachi', when:'Jul – Sep 2026',
   hero:["+127%", "interactions in month two"],
   summary:'A new play studio with no online footprint, launched and grown from scratch.',
   challenge:'No Facebook Page, no Google profile, no ad account. Parents searching nearby simply couldn\'t find the studio.',
   approach:['Created the Facebook Page and Google Business Profile','Set up Meta Business Portfolio and Ads Manager','Video-first reels showing the studio\'s fun and safety','9 influencer collaborations with local parent creators','Follower and engagement campaigns timed with launches'],
   results:[["+127%", "interactions, July to August"], ["+18%", "Instagram views, July to August"], ["45%", "of reels made with influencers"], ["3", "profiles built from zero"], ["100%", "new audience: no presence before us"]],
   highlight:"The Independence Day reel became the studio's best organic post and drove its biggest single day of engagement.",
   services:['Launch setup','Google Business','Reels','Influencers','Meta ads']},
  {slug:'pizza-wing', industry:'Food & café', images:[], name:'Pizza Wing', tag:'Restaurant', place:'Airport & Shah Latif, Karachi', when:'Jun – Aug 2026',
   hero:["+332%", "Facebook reach, June to August"],
   summary:'Two branches brought under one content system, with paid media launched for both.',
   challenge:'An established brand with a big existing Page, but two branches posting without a plan and no paid media running.',
   approach:['One content calendar covering both branches','13 influencer reels through partner creators','Separate WhatsApp ad sets for each branch\'s own neighbourhood'],
   results:[["+332%", "Facebook reach, June to August"], ["+216%", "Facebook engagement, June to August"], ["+167%", "Facebook impressions"], ["+123%", "Instagram reach, June to August"], ["30%", "of posts were influencer collabs"], ["2", "branches, one content system"]],
   highlight:"Facebook reach more than quadrupled between June and August while both branches ran from one plan.",
   services:['Content calendar','Influencers','WhatsApp ads']},
  {slug:'snapchick', industry:'Retail', images:[], name:'Snapchick', tag:'Fashion & retail', place:'Karachi', when:'Nov 2026 – present',
   hero:["60%", "of Instagram views from new audiences"],
   summary:'Content and ads that reach brand-new audiences and drive shoppers to the website and WhatsApp.',
   challenge:'Snapchick needed to reach people who had never heard of it, and turn that attention into store visits and orders.',
   approach:['Reels and stories built for discovery','A sales campaign driving traffic to the website','A WhatsApp campaign for direct orders'],
   results:[["60%", "of Instagram views from non-followers"], ["99.8%", "of Facebook views from non-followers"], ["6.4%", "link click-through rate on ads"], ["2", "ad funnels: website sales and WhatsApp"]],
   highlight:"60% of Instagram views came from people who didn't follow Snapchick yet.",
   services:['Social management','Reels','Sales ads','WhatsApp ads']},
  {slug:'slice-88', industry:'Food & café', images:[], name:'Slice 88', tag:'Pizza, new opening', place:'Karachi', when:'Launch, Sep 2026',
   hero:["81%", "of ad clicks turned into WhatsApp chats"],
   summary:'A launch push for a newly opened pizza spot, sending nearby customers straight into WhatsApp.',
   challenge:'A brand-new spot with no regulars needed people nearby to know it had opened.',
   approach:['A short, local launch campaign','Ads that open a WhatsApp chat directly'],
   results:[["81%", "of link clicks became chats"], ["2", "days from launch to a full chat inbox"]],
   highlight:"Four out of five people who clicked the launch ad went on to start a WhatsApp chat.",
   services:['Launch campaign','WhatsApp ads']}
];
