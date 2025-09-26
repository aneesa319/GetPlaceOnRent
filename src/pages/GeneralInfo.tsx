// src/pages/GeneralInfo.tsx (COMPLETE REPLACEMENT with Amenities Section added)

// src/pages/GeneralInfo.tsx (UPDATED TO USE REAL IMAGES)

import React from "react";

// 🚨 STEP 1: Import the actual images from your assets folder
import roomImage from '../assets/room-image.jpg';
import suiteImage from '../assets/suite-image.jpg';
import houseImage from '../assets/house-image.jpg';
import hotelImage from '../assets/hotel-image.jpg';


// --- Data for Property Cards ---
// 🚨 STEP 2: Update the DUMMY_PROPERTY_CARDS array to use the imported images
const DUMMY_PROPERTY_CARDS = [
  { title: "Rooms", description: "Private rooms in shared spaces", icon: "🏠", style: { backgroundImage: `url(${roomImage})` } },
  { title: "Suites", description: "Spacious suites with amenities", icon: "🛏️", style: { backgroundImage: `url(${suiteImage})` } },
  { title: "Houses", description: "Entire houses for families", icon: "🏡", style: { backgroundImage: `url(${houseImage})` } },
  { title: "Hotels", description: "Professional hotel services", icon: "🏢", style: { backgroundImage: `url(${hotelImage})` } },
];
const PropertyCard = ({ title, description, icon, style }: typeof DUMMY_PROPERTY_CARDS[0]) => (
    <div className="property-card">
        <div className="property-card-image" style={style}>
            <span className="house-icon">{icon}</span>
        </div>
        <div className="property-card-content">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    </div>
);

// --- Data & Component for Amenities (NEW) ---
type Amenity = {
    label: string;
    icon: string;
    iconClass: string;
};

const AMENITIES_LIST: Amenity[] = [
    { label: "WiFi", icon: "📶", iconClass: "icon-wifi" },
    { label: "Parking", icon: "🚗", iconClass: "icon-car" },
    { label: "Kitchen", icon: "☕", iconClass: "icon-kitchen" },
    { label: "TV", icon: "📺", iconClass: "icon-tv" },
    { label: "Pet-Friendly", icon: "🐾", iconClass: "icon-pet" }, 
    { label: "Security", icon: "🛡️", iconClass: "icon-security" },
    { label: "AC/Heating", icon: "🌡️", iconClass: "icon-temp" }, 
    { label: "Laundry", icon: "🧺", iconClass: "icon-laundry" }, 
];

const AmenityCard = ({ label, icon, iconClass }: Amenity) => (
    <div className="amenity-card">
        <div className="amenity-icon-wrapper">
            <div className={`icon ${iconClass}`}>{icon}</div>
        </div>
        <p>{label}</p>
    </div>
);



// --- Data for Features Grid ---
// ... (SEEKER_FEATURES, LISTER_FEATURES, and FeatureCard component remain the same) ...
const SEEKER_FEATURES = [
    { title: "Smart Search", description: "Find properties by location, type, price, and amenities with AI-powered recommendations", icon: "🔍" },
    { title: "Save Favorites", description: "Keep track of properties you love with personalized collections", icon: "🤍" },
    { title: "Direct Messaging", description: "Chat with property owners in real-time with instant notifications", icon: "💬" },
    { title: "Video Calls", description: "Take virtual tours before visiting with HD video quality", icon: "📹" },
    { title: "Location Details", description: "View exact locations and nearby amenities with interactive maps", icon: "📍" },
    { title: "Verified Listings", description: "Connect with verified property owners for peace of mind", icon: "🥼" },
];
const LISTER_FEATURES = [
    { title: "Global Reach", description: "List your property to worldwide audience with multi-language support", icon: "🌐" },
    { title: "Direct Communication", description: "Chat, call, or video chat with potential renters instantly", icon: "🧑‍🤝‍🧑" },
    { title: "Easy Management", description: "Edit, pause, or renew listings anytime with intuitive dashboard", icon: "⏱️" },
    { title: "Free Listings", description: "Start with 5 free property listings to test the platform", icon: "⭐" },
    { title: "Secure Payments", description: "Safe and secure plan purchases with multiple payment options", icon: "💳" },
    { title: "Flexible Plans", description: "Choose Standard ($7) or Premium ($10) plans that fit your needs", icon: "✔️" },
];
const FeatureCard = ({ title, description, icon }: { title: string, description: string, icon: string }) => (
    <div className="feature-card">
        <span className="icon-small">{icon}</span>
        <div className="feature-card-content">
            <h4>{title}</h4>
            <p>{description}</p>
        </div>
    </div>
);


// --- Data & Component for Pricing Plan ---
// ... (Plan type, PricingPlan component, and PRICING_PLANS data remain the same) ...
type Plan = {
    tag?: string;
    title: string;
    price: string;
    smallText: string;
    features: { text: string; check: boolean }[];
    buttonText: string;
    cardClass: string;
    buttonClass: string;
};
const PricingPlan = ({ tag, title, price, smallText, features, buttonText, cardClass, buttonClass }: Plan) => (
    <div className={`pricing-card ${cardClass}`}>
        {tag && <div className="tag">{tag}</div>}
        <div className="pricing-header">
            <h3>{title}</h3>
            <div className="price">{price}</div>
            <p className="price-small-text">{smallText}</p>
        </div>
        <ul className="pricing-features">
            {features.map((f, index) => (
                <li key={index}>
                    <span className="check-icon">{f.check ? '✅' : '✔️'}</span>
                    {f.text}
                </li>
            ))}
        </ul>
        <button className={`btn-pricing ${buttonClass}`}>{buttonText}</button>
    </div>
);
const PRICING_PLANS: Plan[] = [
    {
        title: "Free",
        price: "$0",
        smallText: "Perfect to get started",
        features: [
            { text: "5 free property listings", check: true },
            { text: "Real-time chat support", check: true },
            { text: "Audio & video calls", check: true },
            { text: "Basic property management", check: true },
        ],
        buttonText: "Get Started Free",
        cardClass: "free-card",
        buttonClass: "muted",
    },
    {
        tag: "Most Popular",
        title: "Standard",
        price: "$7",
        smallText: "For growing listers",
        features: [
            { text: "12 total listings (5 free + 7 paid)", check: true },
            { text: "Priority listing placement", check: true },
            { text: "Advanced analytics dashboard", check: true },
            { text: "All free plan features", check: true },
        ],
        buttonText: "Choose Standard",
        cardClass: "standard-card",
        buttonClass: "",
    },
    {
        tag: "Best Value",
        title: "Premium",
        price: "$10",
        smallText: "For serious listers",
        features: [
            { text: "25 total listings (5 free + 20 paid)", check: true },
            { text: "Featured listing badges", check: true },
            { text: "Premium customer support", check: true },
            { text: "All Standard plan features", check: true },
        ],
        buttonText: "Choose Premium",
        cardClass: "premium-card",
        buttonClass: "",
    },
];


// --- Data & Component for "How It Works" ---
// ... (STEPS data and StepItem component remain the same) ...
type Step = {
    number: number;
    title: string;
    icon: string;
    description: string;
};
const STEPS: Step[] = [
    {
        number: 1,
        title: "Search & Discover",
        icon: "🔎",
        description: "Browse thousands of properties worldwide using our smart search filters and AI recommendations",
    },
    {
        number: 2,
        title: "Connect & Communicate",
        icon: "💬",
        description: "Chat, call, or video chat directly with property owners using our built-in communication tools",
    },
    {
        number: 3,
        title: "Book & Enjoy",
        icon: "✔️",
        description: "Finalize your rental agreement and enjoy your perfect space with peace of mind",
    },
];
const StepItem = ({ number, title, icon, description }: Step) => (
    <div className="step-item">
        <div className="step-icon-wrapper">
            <span className="number-tag">{number}</span>
            <div className="step-icon">{icon}</div>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
);
// ------------------------------------------------


export default function GeneralInfo() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero-new">
        <div className="container">
          <div className="tag-label">
            <span className="sparkle">✨</span> Global Property Platform
          </div>

          <h1>
            Find Your Perfect 
            <span className="rental-word"> Rental</span> 
            <span className="space-word"> Space</span>
          </h1>

          <p className="lead-text">
            Discover rooms, suites, houses, and hotels worldwide. Connect directly with property owners through 
            <strong>real-time chat</strong>, 
            <strong>audio</strong>, and 
            <strong>video calls</strong>.
          </p>
        </div>
      </section>
      
      {/* Search Card */}
      <div className="search-card-wrapper">
        <div className="search-card">
          <div className="search-field-group">
            <label htmlFor="location">Where to?</label>
            <div className="input-with-icon">
              <input type="text" id="location" placeholder="City, neighborhood..." autoComplete="off" />
            </div>
          </div>
          <div className="search-field-group">
            <label htmlFor="property-type">Property Type</label>
            <select id="property-type">
              <option>Any Type</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Room</option>
            </select>
          </div>
          <div className="search-field-group">
            <label htmlFor="price-range">Price Range</label>
            <select id="price-range">
              <option>Any Price</option>
              <option>$0 - $500</option>
              <option>$500 - $1500</option>
              <option>$1500+</option>
            </select>
          </div>
          <button className="btn-search">
            Search Properties <span className="sparkle">✨</span>
          </button>
        </div>
      </div>
      
      {/* 2. PROPERTY TYPES GRID */}
      <section className="property-types-section">
          <div className="container">
              <div className="prop-tag-label">
                  <span className="icon">📄</span> Property Types
              </div>

              <h2>
                  Every Type of 
                  <span className="space-word">Space</span>
              </h2>

              <p className="prop-lead-text">
                  From cozy rooms to luxury hotels, find the perfect accommodation for your needs
              </p>

              <div className="property-cards-grid">
                  {DUMMY_PROPERTY_CARDS.map((card) => (
                      <PropertyCard key={card.title} {...card} />
                  ))}
              </div>
          </div>
      </section>

      {/* 3. NEW AMENITIES SECTION (image_16b347.png) */}
      <section className="amenities-section">
        <div className="container">
            <div className="amenities-tag-label">
                <span className="icon">🏡</span> Amenities
            </div>

            <h2>
                Find Properties With Your <span className="amenities-word">Must-Have Amenities</span>
            </h2>

            <p className="amenities-lead-text">
                Filter by the amenities that matter most to you
            </p>

            <div className="amenities-cards-grid">
                {AMENITIES_LIST.map((amenity) => (
                    <AmenityCard key={amenity.label} {...amenity} />
                ))}
            </div>
        </div>
      </section>

      {/* 4. FEATURES SECTION */}
      <section className="features-section">
          <div className="container">
              <div className="feature-tag-label">
                  <span className="icon">⚡</span> Powerful Features
              </div>

              <h2>
                  Everything You <span className="need-word">Need</span>
              </h2>

              <p className="feature-lead-text">
                  Powerful tools for both property seekers and listers
              </p>

              <div className="features-main-grid">
                  <div className="features-column">
                      <div className="features-column-header">
                          <span className="icon-large seeker-icon">🔍</span>
                          <div>
                              <h3>For Property Seekers</h3>
                              <p>Find your perfect space</p>
                          </div>
                      </div>
                      <div className="feature-cards-grid">
                          {SEEKER_FEATURES.map((feature) => (
                              <FeatureCard key={feature.title} {...feature} />
                          ))}
                      </div>
                  </div>

                  <div className="features-column">
                      <div className="features-column-header">
                          <span className="icon-large lister-icon">🏠</span>
                          <div>
                              <h3>For Property Listers</h3>
                              <p>Maximize your reach</p>
                          </div>
                      </div>
                      <div className="feature-cards-grid">
                          {LISTER_FEATURES.map((feature) => (
                              <FeatureCard key={feature.title} {...feature} />
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section className="pricing-section">
          <div className="container">
              <div className="pricing-tag-label">
                  <span className="icon">✨</span> Pricing Plans
              </div>
              
              <h2>
                  Simple, Transparent <span className="pricing-word">Pricing</span>
              </h2>
              
              <p className="pricing-lead-text">
                  Start free, upgrade when you need more listings
              </p>

              <div className="pricing-cards-grid">
                  {PRICING_PLANS.map((plan) => (
                      <PricingPlan key={plan.title} {...plan} />
                  ))}
              </div>
          </div>
      </section>

      {/* 6. HOW IT WORKS SECTION */}
      <section className="how-it-works-section">
          <div className="container">
              <div className="works-tag-label">
                  <span className="icon">⏱️</span> How It Works
              </div>
              
              <h2>
                  How RentWee <span className="works-word">Works</span>
              </h2>
              
              <p className="works-lead-text">
                  Get started in just a few simple steps
              </p>

              <div className="steps-container">
                  <StepItem {...STEPS[0]} />
                  <div className="step-divider"></div>
                  <StepItem {...STEPS[1]} />
                  <div className="step-divider"></div>
                  <StepItem {...STEPS[2]} />
              </div>
          </div>
      </section>
      
      {/* 7. DISCLAIMER TEXT (Now removed from this file, assuming it's placed elsewhere) */}

    </>
  );
}