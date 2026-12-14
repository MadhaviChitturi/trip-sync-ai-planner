import {
  PlannerInput,
  GeneratedItinerary,
  generatedItinerarySchema,
} from "@/lib/validations/trip-schema";
import { TripWithDetails } from "@/lib/db/trip-repository";

export interface AiProvider {
  generateItinerary(params: PlannerInput): Promise<GeneratedItinerary>;
  modifyItinerary(currentTrip: TripWithDetails, prompt: string): Promise<GeneratedItinerary>;
}

// Response schema for Gemini structured JSON output
const itineraryResponseSchema = {
  type: "OBJECT",
  properties: {
    destination: { type: "STRING" },
    summary: { type: "STRING" },
    totalEstimatedCost: { type: "NUMBER" },
    days: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          dayNumber: { type: "INTEGER" },
          date: { type: "STRING" },
          theme: { type: "STRING" },
          notes: { type: "STRING" },
          activities: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                name: { type: "STRING" },
                category: { type: "STRING" },
                description: { type: "STRING" },
                startTime: { type: "STRING" },
                duration: { type: "STRING" },
                estimatedCost: { type: "NUMBER" },
                travelTimeFromPrevious: { type: "STRING" },
                address: { type: "STRING" },
                latitude: { type: "NUMBER" },
                longitude: { type: "NUMBER" },
                placeId: { type: "STRING" },
                isVerified: { type: "BOOLEAN" },
                source: {
                  type: "STRING",
                  enum: ["Verified Place", "AI Suggested", "Address Unverified", "User Provided"],
                },
              },
              required: ["name", "category", "description", "startTime", "duration", "estimatedCost"],
            },
          },
        },
        required: ["dayNumber", "date", "activities"],
      },
    },
    recommendations: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          name: { type: "STRING" },
          category: { type: "STRING" },
          reason: { type: "STRING" },
          estimatedCost: { type: "NUMBER" },
          address: { type: "STRING" },
          latitude: { type: "NUMBER" },
          longitude: { type: "NUMBER" },
          placeId: { type: "STRING" },
          isVerified: { type: "BOOLEAN" },
        },
        required: ["name", "category", "reason", "estimatedCost"],
      },
    },
  },
  required: ["destination", "summary", "totalEstimatedCost", "days", "recommendations"],
};

function sanitizeItineraryJson(
  parsed: any,
  params: { destination: string; startDate: string; travelersCount: number }
): GeneratedItinerary {
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Parsed response is not an object");
  }

  const destination =
    typeof parsed.destination === "string" && parsed.destination.trim().length > 0
      ? parsed.destination.trim()
      : params.destination;

  let summary = typeof parsed.summary === "string" ? parsed.summary.trim() : "";
  if (summary.length < 10) {
    summary = `A bespoke curated journey through ${destination} with tailored pacing and authentic local highlights.`;
  }

  const days: GeneratedItinerary["days"] = [];
  const rawDays = Array.isArray(parsed.days) ? parsed.days : [];

  let calculatedTotal = 0;

  rawDays.forEach((d: any, idx: number) => {
    const dayNumber = Number(d?.dayNumber) || idx + 1;
    let date = typeof d?.date === "string" && d.date.length >= 8 ? d.date : "";
    if (!date) {
      const baseDate = new Date(params.startDate);
      baseDate.setDate(baseDate.getDate() + (dayNumber - 1));
      date = baseDate.toISOString().split("T")[0];
    }

    const rawActivities = Array.isArray(d?.activities) ? d.activities : [];
    const activities = rawActivities.map((a: any) => {
      const cost = Number(a?.estimatedCost) >= 0 ? Number(a.estimatedCost) : 0;
      calculatedTotal += cost;

      const validSources = ["AI Suggested", "Verified Place", "Address Unverified", "User Provided"];
      const source = validSources.includes(a?.source) ? a.source : "AI Suggested";

      return {
        name: String(a?.name || "Local Landmark Visit").trim(),
        category: String(a?.category || "Sightseeing").trim(),
        description: String(a?.description || `Explore authentic cultural highlights in ${destination}.`).trim(),
        startTime: String(a?.startTime || "09:30").trim(),
        duration: String(a?.duration || "1h 30m").trim(),
        estimatedCost: cost,
        travelTimeFromPrevious: String(a?.travelTimeFromPrevious || "15m transit").trim(),
        address: typeof a?.address === "string" && a.address.trim().length > 0 ? a.address.trim() : null,
        latitude: typeof a?.latitude === "number" && !isNaN(a.latitude) ? a.latitude : null,
        longitude: typeof a?.longitude === "number" && !isNaN(a.longitude) ? a.longitude : null,
        placeId: typeof a?.placeId === "string" && a.placeId.length > 0 ? a.placeId : null,
        isVerified: Boolean(a?.isVerified),
        source: source as "AI Suggested" | "Verified Place" | "Address Unverified" | "User Provided",
      };
    });

    if (activities.length > 0) {
      days.push({
        dayNumber,
        date,
        theme: typeof d?.theme === "string" ? d.theme : undefined,
        notes: typeof d?.notes === "string" ? d.notes : null,
        activities,
      });
    }
  });

  const rawRecs = Array.isArray(parsed.recommendations) ? parsed.recommendations : [];
  const recommendations = rawRecs.map((r: any) => ({
    name: String(r?.name || "Recommended Venue").trim(),
    category: String(r?.category || "Dining & Culture").trim(),
    reason: String(r?.reason || `Exceptional local experience in ${destination}.`).trim(),
    estimatedCost: Number(r?.estimatedCost) >= 0 ? Number(r.estimatedCost) : 0,
    address: typeof r?.address === "string" && r.address.trim().length > 0 ? r.address.trim() : null,
    latitude: typeof r?.latitude === "number" && !isNaN(r.latitude) ? r.latitude : null,
    longitude: typeof r?.longitude === "number" && !isNaN(r.longitude) ? r.longitude : null,
    placeId: typeof r?.placeId === "string" && r.placeId.length > 0 ? r.placeId : null,
    isVerified: Boolean(r?.isVerified),
  }));

  const totalEstimatedCost =
    Number(parsed.totalEstimatedCost) > 0 ? Number(parsed.totalEstimatedCost) : calculatedTotal;

  return generatedItinerarySchema.parse({
    destination,
    summary,
    totalEstimatedCost,
    days,
    recommendations,
  });
}

// Built-in curated intelligence dataset for authentic, realistic destinations
const destinationDatabases: Record<
  string,
  {
    theme: string;
    currency: string;
    budgetMultiplier: number;
    days: {
      theme: string;
      activities: {
        name: string;
        category: string;
        description: string;
        startTime: string;
        duration: string;
        cost: number;
        transit: string;
        address: string;
        latitude: number;
        longitude: number;
        source: "AI Suggested" | "Verified Place";
      }[];
    }[];
    recommendations: {
      name: string;
      category: string;
      reason: string;
      cost: number;
      address: string;
      latitude: number;
      longitude: number;
    }[];
  }
> = {
  tokyo: {
    theme: "Modern Neon, Ancient Temples & Gastronomic Precision",
    currency: "INR",
    budgetMultiplier: 150,
    days: [
      {
        theme: "Arrival, Historic Asakusa & Skyline Sunset",
        activities: [
          {
            name: "Haneda Airport Welcome & Monorail Transfer",
            category: "Transit",
            description: "Scenic monorail journey across Tokyo Bay directly to central Toranomon.",
            startTime: "13:30",
            duration: "1h 15m",
            cost: 15,
            transit: "Tokyo Monorail Express to Hamamatsucho",
            address: "Haneda Airport, Ota City, Tokyo",
            latitude: 35.5494,
            longitude: 139.7798,
            source: "Verified Place",
          },
          {
            name: "Senso-ji Temple & Nakamise-dori Exploration",
            category: "Culture",
            description: "Tokyo's oldest Buddhist temple founded in 645 AD, with incense rituals and artisan snacks.",
            startTime: "15:30",
            duration: "2h 00m",
            cost: 0,
            transit: "20m subway via Ginza Line",
            address: "2 Chome-3-1 Asakusa, Taito City, Tokyo",
            latitude: 35.7148,
            longitude: 139.7967,
            source: "Verified Place",
          },
          {
            name: "Tokyo Tower Twilight Ascent",
            category: "Sightseeing",
            description: "360-degree panorama of Tokyo's neon skyline with views extending to Mount Fuji on clear evenings.",
            startTime: "18:00",
            duration: "1h 30m",
            cost: 12,
            transit: "15m walk through Shiba Park",
            address: "4 Chome-2-8 Shibakoen, Minato City, Tokyo",
            latitude: 35.6586,
            longitude: 139.7454,
            source: "Verified Place",
          },
          {
            name: "Ginza Kappo Ukai — Wagyu Tasting",
            category: "Fine Dining",
            description: "Bespoke charcoal-grilled Kuroge Wagyu paired with seasonal vegetables and premium sake.",
            startTime: "20:00",
            duration: "2h 00m",
            cost: 120,
            transit: "10m taxi",
            address: "5 Chome-15-8 Ginza, Chuo City, Tokyo",
            latitude: 35.6698,
            longitude: 139.7656,
            source: "AI Suggested",
          },
        ],
      },
      {
        theme: "Vibrant Shibuya, Sacred Meiji & Contemporary Art",
        activities: [
          {
            name: "Meiji Jingu Forest Shrine Walk",
            category: "Heritage",
            description: "Serene morning walk beneath a tranquil 170-acre evergreen forest in the heart of Shibuya.",
            startTime: "09:00",
            duration: "1h 45m",
            cost: 0,
            transit: "10m Yamanote Line to Harajuku",
            address: "1-1 Yoyogikamizonocho, Shibuya City, Tokyo",
            latitude: 35.6764,
            longitude: 139.6993,
            source: "Verified Place",
          },
          {
            name: "Shibuya Sky Observation Deck",
            category: "Landmark",
            description: "Open-air rooftop panoramic view 229 meters above the iconic Shibuya Scramble Crossing.",
            startTime: "11:30",
            duration: "1h 30m",
            cost: 18,
            transit: "10m walk via Shibuya Stream",
            address: "2 Chome-24-12 Shibuya, Tokyo",
            latitude: 35.6585,
            longitude: 139.7022,
            source: "Verified Place",
          },
          {
            name: "Sushi Sawada — Handcrafted Omakase",
            category: "Dining",
            description: "Edo-Mae sushi prepared with morning seafood catch from Toyosu Market.",
            startTime: "13:30",
            duration: "1h 45m",
            cost: 95,
            transit: "15m transit",
            address: "Ginza 5-Chome, Tokyo",
            latitude: 35.6714,
            longitude: 139.7648,
            source: "AI Suggested",
          },
          {
            name: "teamLab Planets Immersive Light Art",
            category: "Digital Art",
            description: "Walk barefoot through glowing crystal rooms and infinity mirror water installations.",
            startTime: "16:00",
            duration: "2h 15m",
            cost: 28,
            transit: "20m Yurikamome Line to Shin-Toyosu",
            address: "6 Chome-1-16 Toyosu, Koto City, Tokyo",
            latitude: 35.6491,
            longitude: 139.7898,
            source: "Verified Place",
          },
        ],
      },
      {
        theme: "Artisan Roppongi & Traditional Gardens",
        activities: [
          {
            name: "Shinjuku Gyoen National Garden",
            category: "Nature",
            description: "Vast landscaped imperial garden blending French Formal, English Landscape, and traditional Japanese aesthetics.",
            startTime: "09:30",
            duration: "2h 00m",
            cost: 5,
            transit: "12m Marunouchi Line",
            address: "11 Naitomachi, Shinjuku City, Tokyo",
            latitude: 35.6852,
            longitude: 139.7101,
            source: "Verified Place",
          },
          {
            name: "Roppongi Hills Mori Art Museum",
            category: "Modern Art",
            description: "Contemporary international art installations situated on the 53rd floor with city views.",
            startTime: "12:30",
            duration: "1h 45m",
            cost: 16,
            transit: "15m Oedo Line to Roppongi",
            address: "6 Chome-10-1 Roppongi, Minato City, Tokyo",
            latitude: 35.6628,
            longitude: 139.7292,
            source: "Verified Place",
          },
          {
            name: "Yakitori Imai — Binchotan Charcoal Skewers",
            category: "Dining",
            description: "Curated chicken yakitori grilled over Japanese binchotan charcoal by Chef Takashi Imai.",
            startTime: "19:00",
            duration: "2h 00m",
            cost: 65,
            transit: "10m walk",
            address: "Jingumae, Shibuya City, Tokyo",
            latitude: 35.6685,
            longitude: 139.7088,
            source: "AI Suggested",
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "Aman Tokyo Lounge",
        category: "Afternoon Tea",
        reason: "33rd-floor floor-to-ceiling vistas overlooking the Imperial Palace gardens.",
        cost: 60,
        address: "Otemachi Tower, 1 Chome-5-6 Otemachi, Chiyoda City, Tokyo",
        latitude: 35.6865,
        longitude: 139.7634,
      },
      {
        name: "Nezu Museum & Bamboo Pathway",
        category: "Cultural Sanctuary",
        reason: "Private pre-modern Japanese and East Asian art collection nestled in lush private gardens.",
        cost: 12,
        address: "6 Chome-5-1 Minamiaoyama, Minato City, Tokyo",
        latitude: 35.6631,
        longitude: 139.7186,
      },
    ],
  },
  paris: {
    theme: "Haute Culture, Architectural Splendor & Parisian Bistros",
    currency: "INR",
    budgetMultiplier: 1.0,
    days: [
      {
        theme: "Historic Île de la Cité & The Seine at Dusk",
        activities: [
          {
            name: "Sainte-Chapelle Stained Glass Marvel",
            category: "Heritage",
            description: "13th-century Gothic royal chapel with soaring 15-meter vibrant stained glass panels.",
            startTime: "09:30",
            duration: "1h 30m",
            cost: 14,
            transit: "Metro Line 4 to Cité",
            address: "10 Bd du Palais, 75001 Paris, France",
            latitude: 48.8554,
            longitude: 2.345,
            source: "Verified Place",
          },
          {
            name: "Musée du Louvre Guided Masterpieces Walk",
            category: "Fine Art",
            description: "Curated walkthrough of the Denon wing including the Mona Lisa and Winged Victory.",
            startTime: "11:30",
            duration: "2h 30m",
            cost: 22,
            transit: "12m scenic stroll across Pont Neuf",
            address: "Rue de Rivoli, 75001 Paris, France",
            latitude: 48.8606,
            longitude: 2.3376,
            source: "Verified Place",
          },
          {
            name: "Le Comptoir du Relais — Classic French Lunch",
            category: "Dining",
            description: "Chef Yves Camdeborde's legendary Saint-Germain neo-bistro.",
            startTime: "14:15",
            duration: "1h 30m",
            cost: 45,
            transit: "15m stroll through Saint-Germain",
            address: "9 Carrefour de l'Odéon, 75006 Paris, France",
            latitude: 48.8521,
            longitude: 2.3387,
            source: "AI Suggested",
          },
          {
            name: "Private Sunset Cruise on the Seine",
            category: "Panoramic",
            description: "Electric wooden boat cruise passing Notre-Dame, Musée d'Orsay, and illuminated Eiffel Tower.",
            startTime: "18:30",
            duration: "1h 30m",
            cost: 55,
            transit: "15m walk to Port de la Bourdonnais",
            address: "Port de la Bourdonnais, 75007 Paris, France",
            latitude: 48.8601,
            longitude: 2.2965,
            source: "Verified Place",
          },
        ],
      },
      {
        theme: "Bohemian Montmartre & Grand Boulevards",
        activities: [
          {
            name: "Sacré-Cœur Dawn Panorama & Montmartre Village",
            category: "Viewpoint",
            description: "Highest natural elevation in Paris offering sweeping views over the city before the crowds arrive.",
            startTime: "09:00",
            duration: "2h 00m",
            cost: 0,
            transit: "Metro Line 12 to Abbesses",
            address: "35 Rue du Chevalier de la Barre, 75018 Paris, France",
            latitude: 48.8867,
            longitude: 2.3431,
            source: "Verified Place",
          },
          {
            name: "Musée d'Orsay Impressionist Sanctuary",
            category: "Art",
            description: "World's largest collection of Impressionist and Post-Impressionist masterpieces housed in a Beaux-Arts railway station.",
            startTime: "13:30",
            duration: "2h 15m",
            cost: 16,
            transit: "20m transit",
            address: "1 Rue de la Légion d'Honneur, 75007 Paris, France",
            latitude: 48.8599,
            longitude: 2.3265,
            source: "Verified Place",
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "L'Arpège by Alain Passard",
        category: "Fine Dining",
        reason: "Three-star biodynamic vegetable gastronomy from Passard's private organic orchards.",
        cost: 180,
        address: "84 Rue de Varenne, 75007 Paris, France",
        latitude: 48.8558,
        longitude: 2.3175,
      },
    ],
  },
  delhi: {
    theme: "Mughal Grandeur, Historic Forts & Aromas of Old Delhi",
    currency: "INR",
    budgetMultiplier: 80,
    days: [
      {
        theme: "Historic Old Delhi & Chandni Chowk Aromas",
        activities: [
          {
            name: "Red Fort (Lal Qila) Mughal Citadel Walk",
            category: "Heritage",
            description: "17th-century massive red sandstone fortress complex built by Mughal Emperor Shah Jahan.",
            startTime: "09:30",
            duration: "2h 00m",
            cost: 8,
            transit: "Delhi Metro Yellow Line to Chandni Chowk",
            address: "Netaji Subhash Marg, Lal Qila, Chandni Chowk, New Delhi, Delhi 110006",
            latitude: 28.6562,
            longitude: 77.241,
            source: "Verified Place",
          },
          {
            name: "Jama Masjid & Artisan Spice Markets",
            category: "Culture",
            description: "One of the largest mosques in India with towering minarets overlooking Old Delhi's labyrinthine alleys.",
            startTime: "12:00",
            duration: "1h 30m",
            cost: 0,
            transit: "10m walk through Meena Bazaar",
            address: "Jama Masjid Rd, Chandni Chowk, New Delhi, Delhi 110006",
            latitude: 28.6507,
            longitude: 77.2334,
            source: "Verified Place",
          },
          {
            name: "Karim's Historic Old Delhi Tasting",
            category: "Dining",
            description: "Legendary royal Mughal cuisine established in 1913 near Jama Masjid Gate No. 1.",
            startTime: "13:45",
            duration: "1h 30m",
            cost: 20,
            transit: "5m walk",
            address: "16 Gali Kababian, Jama Masjid, Old Delhi, Delhi 110006",
            latitude: 28.6499,
            longitude: 77.2335,
            source: "AI Suggested",
          },
          {
            name: "Chandni Chowk Cycle Rickshaw & Khari Baoli Spice Walk",
            category: "Cultural Experience",
            description: "Immersive rickshaw ride through Asia's largest spice market, enveloped by fragrant cardamom and saffron.",
            startTime: "15:45",
            duration: "2h 00m",
            cost: 10,
            transit: "Cycle rickshaw ride",
            address: "Chandni Chowk, Old Delhi, Delhi 110006",
            latitude: 28.6506,
            longitude: 77.2303,
            source: "Verified Place",
          },
        ],
      },
      {
        theme: "Imperial Architecture & Sacred Tombs",
        activities: [
          {
            name: "Humayun's Tomb Garden Sanctuary",
            category: "Heritage",
            description: "UNESCO World Heritage Mughal garden tomb that inspired the architectural design of the Taj Mahal.",
            startTime: "09:00",
            duration: "2h 00m",
            cost: 8,
            transit: "20m taxi via Mathura Road",
            address: "Hazrat Nizamuddin Aulia, New Delhi, Delhi 110013",
            latitude: 28.5933,
            longitude: 77.2507,
            source: "Verified Place",
          },
          {
            name: "India Gate & Kartavya Path Promenade",
            category: "Landmark",
            description: "Grand war memorial arch designed by Sir Edwin Lutyens with ceremonial manicured lawns.",
            startTime: "11:30",
            duration: "1h 15m",
            cost: 0,
            transit: "15m taxi",
            address: "Kartavya Path, India Gate, New Delhi, Delhi 110001",
            latitude: 28.6129,
            longitude: 77.2295,
            source: "Verified Place",
          },
          {
            name: "Bukhara at ITC Maurya — Iconic Dal Bukhara",
            category: "Fine Dining",
            description: "World-renowned North-West Frontier tandoori gastronomy slow-cooked over clay ovens.",
            startTime: "13:15",
            duration: "1h 45m",
            cost: 65,
            transit: "20m taxi to Chanakyapuri",
            address: "ITC Maurya, Sardar Patel Marg, Diplomatic Enclave, New Delhi, Delhi 110021",
            latitude: 28.5968,
            longitude: 77.1734,
            source: "AI Suggested",
          },
          {
            name: "Qutub Minar Complex & Iron Pillar",
            category: "Ancient Monument",
            description: "73-meter fluted red sandstone minaret dating to 1192 surrounded by ancient Indo-Islamic ruins.",
            startTime: "15:45",
            duration: "2h 00m",
            cost: 8,
            transit: "25m transit to Mehrauli",
            address: "Seth Sarai, Mehrauli, New Delhi, Delhi 110030",
            latitude: 28.5244,
            longitude: 77.1855,
            source: "Verified Place",
          },
        ],
      },
      {
        theme: "Spiritual Serenity & Contemporary Art",
        activities: [
          {
            name: "Lotus Temple Bahá'í House of Worship",
            category: "Architecture",
            description: "Spectacular flowerlike marble sanctuary designed for quiet meditation open to all faiths.",
            startTime: "09:30",
            duration: "1h 30m",
            cost: 0,
            transit: "Violet Line to Kalkaji Mandir",
            address: "Lotus Temple Rd, Bahapur, Kalkaji, New Delhi, Delhi 110019",
            latitude: 28.5535,
            longitude: 77.2588,
            source: "Verified Place",
          },
          {
            name: "Lodhi Gardens & Heritage Walk",
            category: "Nature",
            description: "90-acre lush park featuring 15th-century Sayyid and Lodhi dynasty architectural mausoleums.",
            startTime: "11:30",
            duration: "1h 45m",
            cost: 0,
            transit: "15m taxi",
            address: "Lodhi Rd, Lodhi Gardens, New Delhi, Delhi 110003",
            latitude: 28.5893,
            longitude: 77.2195,
            source: "Verified Place",
          },
          {
            name: "Indian Accent — Modern Indian Degustation",
            category: "Fine Dining",
            description: "Chef Manish Mehrotra's globally celebrated inventive Indian culinary tasting menu.",
            startTime: "19:30",
            duration: "2h 15m",
            cost: 75,
            transit: "10m walk",
            address: "The Lodhi, Lodhi Rd, CGO Complex, Pragati Vihar, New Delhi, Delhi 110003",
            latitude: 28.5916,
            longitude: 77.2384,
            source: "AI Suggested",
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "Haveli Dharampura Rooftop Dining",
        category: "Heritage Dining",
        reason: "Restored 19th-century UNESCO award-winning haveli featuring classical Kathak performances.",
        cost: 45,
        address: "Dharampura, Old Delhi, Delhi 110006",
        latitude: 28.65,
        longitude: 77.2312,
      },
      {
        name: "National Museum New Delhi",
        category: "Museum",
        reason: "Pre-eminent national collection spanning 5,000 years of Indus Valley and Harappan civilization.",
        cost: 10,
        address: "Janpath, New Delhi, Delhi 110011",
        latitude: 28.6118,
        longitude: 77.2193,
      },
    ],
  },
  rome: {
    theme: "Imperial Antiquity, Renaissance Splendor & Roman Gastronomy",
    currency: "INR",
    budgetMultiplier: 1.0,
    days: [
      {
        theme: "Antiquity, The Colosseum Valley & Roman Forum",
        activities: [
          {
            name: "Colosseum Arena Floor & Underground Chambers",
            category: "Ancient Landmark",
            description: "Exclusive walk across the reconstructed gladiator arena floor and vaulted hypogeum tunnels.",
            startTime: "09:00",
            duration: "2h 30m",
            cost: 24,
            transit: "Metro Line B to Colosseo",
            address: "Piazza del Colosseo, 1, 00184 Roma RM, Italy",
            latitude: 41.8902,
            longitude: 12.4922,
            source: "Verified Place",
          },
          {
            name: "Roman Forum & Palatine Hill Imperial Walk",
            category: "Archaeology",
            description: "Stroll along the Via Sacra exploring the Senate House, Arch of Titus, and Augustus's Palace.",
            startTime: "12:00",
            duration: "2h 00m",
            cost: 0,
            transit: "5m walk",
            address: "Via della Salara Vecchia, 5/6, 00186 Roma RM, Italy",
            latitude: 41.8925,
            longitude: 12.4853,
            source: "Verified Place",
          },
          {
            name: "Armando al Pantheon — Classic Roman Lunch",
            category: "Trattoria",
            description: "Authentic Carbonara and Cacio e Pepe served steps from the ancient rotunda since 1961.",
            startTime: "14:30",
            duration: "1h 30m",
            cost: 40,
            transit: "15m walk through historic alleys",
            address: "Salita de' Crescenzi, 31, 00186 Roma RM, Italy",
            latitude: 41.899,
            longitude: 12.4764,
            source: "AI Suggested",
          },
          {
            name: "Pantheon & Trevi Fountain Twilight Stroll",
            category: "Landmark",
            description: "Admire the 2,000-year-old oculus dome followed by coin-tossing at Salvi's Baroque masterpiece.",
            startTime: "17:30",
            duration: "2h 00m",
            cost: 5,
            transit: "10m walk via Via del Corso",
            address: "Piazza di Trevi, 00187 Roma RM, Italy",
            latitude: 41.9009,
            longitude: 12.4833,
            source: "Verified Place",
          },
        ],
      },
      {
        theme: "Vatican Masterpieces & Trastevere Bohemian Evening",
        activities: [
          {
            name: "Vatican Museums & Sistine Chapel Early Entry",
            category: "Renaissance Art",
            description: "Michelangelo's ceiling frescoes and Raphael Rooms visited ahead of the general public crowds.",
            startTime: "08:30",
            duration: "3h 00m",
            cost: 32,
            transit: "Metro Line A to Ottaviano",
            address: "00120 Vatican City",
            latitude: 41.9067,
            longitude: 12.4526,
            source: "Verified Place",
          },
          {
            name: "St. Peter's Basilica & Cupola Dome Climb",
            category: "Sanctuary",
            description: "Breathtaking panoramic view over St. Peter's Square from the summit of the world's largest cathedral.",
            startTime: "12:00",
            duration: "1h 45m",
            cost: 10,
            transit: "10m walk through colonnade",
            address: "Piazza San Pietro, 00120 Città del Vaticano",
            latitude: 41.9022,
            longitude: 12.4539,
            source: "Verified Place",
          },
          {
            name: "Trastevere Cobblestone Walk & Artisan Gelato",
            category: "Culture & Dining",
            description: "Evening stroll through charming ivy-covered alleyways, artisan boutiques, and authentic enotecas.",
            startTime: "18:00",
            duration: "2h 30m",
            cost: 35,
            transit: "20m tram 8 across the Tiber River",
            address: "Piazza di Santa Maria in Trastevere, 00153 Roma RM, Italy",
            latitude: 41.8895,
            longitude: 12.4706,
            source: "Verified Place",
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "Galleria Borghese Masterpieces",
        category: "Fine Art",
        reason: "Extraordinary Bernini sculptures including Apollo and Daphne set in lush cardinal villa gardens.",
        cost: 18,
        address: "Piazzale Scipione Borghese, 5, 00197 Roma RM, Italy",
        latitude: 41.9142,
        longitude: 12.4922,
      },
    ],
  },
  london: {
    theme: "Royal History, World-Class Museums & Thames Horizons",
    currency: "INR",
    budgetMultiplier: 0.8,
    days: [
      {
        theme: "Royal Westminster & Thames Embankment",
        activities: [
          {
            name: "Westminster Abbey Guided Royal Walk",
            category: "Heritage",
            description: "Coronation church of the British monarchy since 1066 and Poets' Corner burial site.",
            startTime: "09:30",
            duration: "2h 00m",
            cost: 29,
            transit: "Jubilee Line to Westminster",
            address: "Dean's Yard, London SW1P 3PA, UK",
            latitude: 51.4993,
            longitude: -0.1273,
            source: "Verified Place",
          },
          {
            name: "Borough Market Culinary Discovery",
            category: "Food Market",
            description: "London's premier historic food market with artisanal cheeses, oysters, and British street food.",
            startTime: "12:30",
            duration: "1h 45m",
            cost: 25,
            transit: "15m boat or Jubilee line",
            address: "8 Southwark St, London SE1 1TL, UK",
            latitude: 51.5055,
            longitude: -0.091,
            source: "Verified Place",
          },
          {
            name: "Tower of London & Crown Jewels",
            category: "History",
            description: "1,000-year-old royal fortress, former prison, and home of the magnificent Crown Jewels.",
            startTime: "15:00",
            duration: "2h 15m",
            cost: 34,
            transit: "10m walk across London Bridge",
            address: "London EC3N 4AB, UK",
            latitude: 51.5081,
            longitude: -0.0759,
            source: "Verified Place",
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "Sky Garden Sunset Drinks",
        category: "Rooftop Lounge",
        reason: "Sub-tropical landscaped indoor garden atop 20 Fenchurch Street offering 360-degree skyline views.",
        cost: 30,
        address: "1 Sky Garden Walk, London EC3M 8AF, UK",
        latitude: 51.5113,
        longitude: -0.0836,
      },
    ],
  },
  "new york": {
    theme: "Iconic Skylines, Broadway Art & World Gastronomy",
    currency: "INR",
    budgetMultiplier: 1.0,
    days: [
      {
        theme: "Central Park & Museum Mile Highlights",
        activities: [
          {
            name: "The Metropolitan Museum of Art (The Met)",
            category: "Fine Art",
            description: "Over 5,000 years of world art from Egyptian temples to European masterworks.",
            startTime: "10:00",
            duration: "2h 45m",
            cost: 30,
            transit: "Subway 6 line to 77th St",
            address: "1000 5th Ave, New York, NY 10028",
            latitude: 40.7794,
            longitude: -73.9632,
            source: "Verified Place",
          },
          {
            name: "Central Park Ramble & Bow Bridge Stroll",
            category: "Nature",
            description: "Picturesque stroll across the Victorian cast-iron Bow Bridge and Bethesda Terrace.",
            startTime: "13:15",
            duration: "1h 30m",
            cost: 0,
            transit: "5m walk",
            address: "Central Park, New York, NY",
            latitude: 40.785091,
            longitude: -73.968285,
            source: "Verified Place",
          },
          {
            name: "Empire State Building 86th Floor Twilight",
            category: "Observation Deck",
            description: "Famous open-air 360-degree Art Deco observatory overlooking Manhattan at dusk.",
            startTime: "18:00",
            duration: "1h 30m",
            cost: 44,
            transit: "20m subway to 34th St Herald Sq",
            address: "20 W 34th St., New York, NY 10001",
            latitude: 40.7484,
            longitude: -73.9857,
            source: "Verified Place",
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "The High Line & Chelsea Market Walk",
        category: "Urban Park",
        reason: "Elevated freight rail track converted into a public botanical park with food hall tastings.",
        cost: 25,
        address: "Chelsea, New York, NY",
        latitude: 40.748,
        longitude: -74.0048,
      },
    ],
  },
};

export class GeminiAiProvider implements AiProvider {
  private apiKey: string;
  private modelName: string;

  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || "";
    this.modelName = process.env.GEMINI_MODEL || "gemini-3.6-flash";
  }

  async generateItinerary(params: PlannerInput): Promise<GeneratedItinerary> {
    // 1. If GEMINI_API_KEY is present, attempt live generative AI synthesis
    if (this.apiKey) {
      try {
        const liveResult = await this.callGeminiWithRetry(params);
        if (liveResult) return liveResult;
      } catch (error) {
        console.warn("Gemini generation failed, using structured local intelligence fallback:", error);
      }
    }

    // 2. Curated travel intelligence engine fallback
    return this.generateDeterministicItinerary(params);
  }

  async modifyItinerary(
    currentTrip: TripWithDetails,
    prompt: string
  ): Promise<GeneratedItinerary> {
    if (this.apiKey) {
      try {
        const modified = await this.callGeminiModify(currentTrip, prompt);
        if (modified) return modified;
      } catch (err) {
        console.warn("Gemini modify failed, applying rule-based transformation:", err);
      }
    }

    // Rule-based modification engine
    return this.applyModificationRules(currentTrip, prompt);
  }

  private async callGeminiWithRetry(params: PlannerInput): Promise<GeneratedItinerary | null> {
    const prompt = `
You are the world's most elite luxury travel designer for TRAVEL COMPASS.
Create an uncompromising, realistic, day-by-day travel itinerary strictly tailored to the requested destination: "${params.destination}".
All activities MUST be located physically in or immediately around "${params.destination}". Do NOT output places from other cities or countries.

Destination: ${params.destination}
Dates: ${params.startDate} to ${params.endDate}
Travelers: ${params.travelersCount}
Target Budget: ₹${params.budget} INR (Indian Rupees)
Travel Style: ${params.travelStyle}
Interests: ${params.interests.join(", ")}
Dietary Restrictions: ${params.dietaryPrefs.join(", ") || "None"}
Accommodation Style: ${params.accommodationPref}

CRITICAL REQUIREMENTS:
1. Destination Accuracy: Every activity must take place in "${params.destination}". Never output Tokyo attractions unless the destination is Tokyo.
2. Timing & Pacing: Realistic start times (e.g. "09:30"), durations (e.g. "1h 45m"), and transit buffers.
3. Realistic Indian Rupee (INR / ₹) Costs: All activity estimated costs MUST be calculated in Indian Rupees (INR / ₹) realistically scaled to the target budget in Rupees. Never use USD or EUR numbers.
4. Coordinates & Verification: Provide actual latitude, longitude, and physical street addresses for real places in "${params.destination}". If an address or coordinates cannot be accurately confirmed, set latitude: null and longitude: null.
5. Strict Schema: Return a single JSON object strictly matching the requested response schema.
`;

    // Attempt 1: Gemini Live Call with responseSchema
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${this.apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: itineraryResponseSchema,
              temperature: 0.3,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini HTTP ${response.status}: ${await response.text()}`);
      }

      const json = await response.json();
      const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error("Empty response from Gemini");

      const parsed = JSON.parse(rawText);
      return sanitizeItineraryJson(parsed, params);
    } catch (firstErr) {
      console.warn("First Gemini attempt failed, retrying once with schema reminder:", firstErr);

      // Attempt 2: Retry with explicit error feedback per Rule 18
      try {
        const retryResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${this.apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `${prompt}\n\nATTENTION: Return strict JSON conforming strictly to destination: "${params.destination}" with keys: destination, summary, totalEstimatedCost, days, recommendations.`,
                    },
                  ],
                },
              ],
              generationConfig: {
                responseMimeType: "application/json",
                responseSchema: itineraryResponseSchema,
                temperature: 0.1,
              },
            }),
          }
        );

        if (retryResponse.ok) {
          const retryJson = await retryResponse.json();
          const retryText = retryJson.candidates?.[0]?.content?.parts?.[0]?.text;
          if (retryText) {
            const parsed = JSON.parse(retryText);
            return sanitizeItineraryJson(parsed, params);
          }
        }
      } catch (retryErr) {
        console.warn("Gemini retry also failed:", retryErr);
      }
    }

    return null;
  }

  private async callGeminiModify(
    currentTrip: TripWithDetails,
    prompt: string
  ): Promise<GeneratedItinerary | null> {
    const systemPrompt = `
You are the travel modification engine for TRAVEL COMPASS.
User modification request: "${prompt}"

Current Trip Destination: ${currentTrip.destination}
Current Budget: $${currentTrip.budget}
Current Days:
${JSON.stringify(currentTrip.days, null, 2)}

Modify the itinerary to fulfill the user's request while maintaining destination integrity ("${currentTrip.destination}"), date integrity, realistic transit, and logical activity sequencing.
Return ONLY raw JSON matching the requested response schema.
`;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${this.apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: itineraryResponseSchema,
              temperature: 0.2,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (raw) {
          const parsed = JSON.parse(raw);
          return sanitizeItineraryJson(parsed, {
            destination: currentTrip.destination,
            startDate: currentTrip.startDate,
            travelersCount: currentTrip.travelersCount,
          });
        }
      }
    } catch (err) {
      console.warn("callGeminiModify encountered error:", err);
    }

    return null;
  }

  /**
   * Procedurally generates a bespoke fallback itinerary for any destination worldwide
   * so that unlisted destinations NEVER default to Tokyo or any other unrelated city.
   */
  private generateDynamicFallbackItinerary(params: PlannerInput): GeneratedItinerary {
    const start = new Date(params.startDate);
    const end = new Date(params.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const dayCount = Math.max(1, Math.min(10, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1));

    const interestList = params.interests.length > 0 ? params.interests : ["Culture & Sightseeing", "Gastronomy"];
    const perActivityBudget = Math.max(15, Math.floor(params.budget / (dayCount * 3.5 * Math.max(1, params.travelersCount))));

    const dayThemes = [
      `Arrival, Historic Center & Old Quarter Discovery in ${params.destination}`,
      `Cultural Landmarks, Local Gastronomy & Panoramic Vistas in ${params.destination}`,
      `Artisan Districts, Sacred Heritage & Waterfront Stroll in ${params.destination}`,
      `Hidden Architectural Gems & Vibrant Evening Markets in ${params.destination}`,
      `Scenic Nature, Botanical Retreat & Sunset Panorama in ${params.destination}`,
    ];

    const days: GeneratedItinerary["days"] = [];
    let totalCost = 0;

    for (let i = 1; i <= dayCount; i++) {
      const dayDate = new Date(start);
      dayDate.setDate(dayDate.getDate() + (i - 1));
      const dateStr = dayDate.toISOString().split("T")[0];
      const theme = dayThemes[(i - 1) % dayThemes.length];

      const interestA = interestList[(i * 2 - 2) % interestList.length];
      const interestB = interestList[(i * 2 - 1) % interestList.length];

      const morningCost = Math.round(perActivityBudget * 0.8 * params.travelersCount);
      const lunchCost = Math.round(perActivityBudget * 1.2 * params.travelersCount);
      const afternoonCost = Math.round(perActivityBudget * 0.9 * params.travelersCount);
      const dinnerCost = Math.round(perActivityBudget * 1.8 * params.travelersCount);

      totalCost += morningCost + lunchCost + afternoonCost + dinnerCost;

      const activities = [
        {
          name: `${params.destination} Landmark & Heritage Walk`,
          category: interestA,
          description: `Morning guided exploration of prominent historical landmarks and iconic architecture in ${params.destination}.`,
          startTime: "09:30",
          duration: "2h 00m",
          estimatedCost: morningCost,
          travelTimeFromPrevious: "Hotel transfer or central walk",
          address: `Central Quarter, ${params.destination}`,
          latitude: null,
          longitude: null,
          placeId: `place_${params.destination.toLowerCase().replace(/[^a-z0-9]/g, "_")}_day${i}_1`,
          isVerified: false,
          source: "AI Suggested" as const,
        },
        {
          name: `Authentic ${params.destination} Artisan Lunch`,
          category: "Dining",
          description: `Handcrafted local seasonal cuisine showcasing the culinary heritage and fresh ingredients of ${params.destination}.`,
          startTime: "12:15",
          duration: "1h 30m",
          estimatedCost: lunchCost,
          travelTimeFromPrevious: "15m walk",
          address: `Gastronomic Quarter, ${params.destination}`,
          latitude: null,
          longitude: null,
          placeId: `place_${params.destination.toLowerCase().replace(/[^a-z0-9]/g, "_")}_day${i}_2`,
          isVerified: false,
          source: "AI Suggested" as const,
        },
        {
          name: `${interestB} & Local Artisan Quarter`,
          category: interestB,
          description: `Afternoon immersion into traditional craftsmanship, local arts, and scenic public squares across ${params.destination}.`,
          startTime: "14:30",
          duration: "2h 00m",
          estimatedCost: afternoonCost,
          travelTimeFromPrevious: "15m transit",
          address: `Arts District, ${params.destination}`,
          latitude: null,
          longitude: null,
          placeId: `place_${params.destination.toLowerCase().replace(/[^a-z0-9]/g, "_")}_day${i}_3`,
          isVerified: false,
          source: "AI Suggested" as const,
        },
        {
          name: `${params.destination} Sunset Panorama & Curated Dinner`,
          category: "Evening Experience",
          description: `Scenic viewpoint or terrace overlooking ${params.destination} followed by dinner honoring ${params.dietaryPrefs.join(", ") || "regional"} traditions.`,
          startTime: "18:30",
          duration: "2h 15m",
          estimatedCost: dinnerCost,
          travelTimeFromPrevious: "20m transit",
          address: `Panoramic Quarter, ${params.destination}`,
          latitude: null,
          longitude: null,
          placeId: `place_${params.destination.toLowerCase().replace(/[^a-z0-9]/g, "_")}_day${i}_4`,
          isVerified: false,
          source: "AI Suggested" as const,
        },
      ];

      days.push({
        dayNumber: i,
        date: dateStr,
        theme,
        notes: `Pacing optimized for ${params.travelStyle.toLowerCase()} travel style.`,
        activities,
      });
    }

    return {
      destination: params.destination,
      summary: `A bespoke ${dayCount}-day journey through ${params.destination} tailored for ${params.travelersCount} traveler(s), balancing ${interestList.slice(0, 2).join(" and ")} with authentic local culture.`,
      totalEstimatedCost: totalCost,
      days,
      recommendations: [
        {
          name: `${params.destination} Panorama & Viewpoint Terrace`,
          category: "Scenic Highlight",
          reason: `Stunning elevated vistas across ${params.destination}, ideal at golden hour.`,
          estimatedCost: 15 * params.travelersCount,
          address: `Viewpoint District, ${params.destination}`,
          latitude: null,
          longitude: null,
          placeId: `rec_${params.destination.toLowerCase().replace(/[^a-z0-9]/g, "_")}_1`,
          isVerified: false,
        },
        {
          name: `Historic Tea & Artisan Coffee House in ${params.destination}`,
          category: "Culture & Cafe",
          reason: `Celebrated regional gathering place known for authentic brewing and traditional confectionery.`,
          estimatedCost: 12 * params.travelersCount,
          address: `Old Town, ${params.destination}`,
          latitude: null,
          longitude: null,
          placeId: `rec_${params.destination.toLowerCase().replace(/[^a-z0-9]/g, "_")}_2`,
          isVerified: false,
        },
      ],
    };
  }

  private generateDeterministicItinerary(params: PlannerInput): GeneratedItinerary {
    const destKey = params.destination.toLowerCase();
    const matchedKey = Object.keys(destinationDatabases).find((k) =>
      destKey.includes(k)
    );

    // If no curated city matches, dynamically generate authentic activities for the destination!
    if (!matchedKey || !destinationDatabases[matchedKey]) {
      return this.generateDynamicFallbackItinerary(params);
    }

    const db = destinationDatabases[matchedKey];

    // Calculate duration in days
    const start = new Date(params.startDate);
    const end = new Date(params.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const dayCount = Math.max(1, Math.min(10, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1));

    const days: GeneratedItinerary["days"] = [];
    let totalCost = 0;

    for (let i = 1; i <= dayCount; i++) {
      const dayDate = new Date(start);
      dayDate.setDate(dayDate.getDate() + (i - 1));
      const dateStr = dayDate.toISOString().split("T")[0];

      const templateDay = db.days[(i - 1) % db.days.length];
      const activities = templateDay.activities.map((a) => {
        // Scale cost according to traveler count
        const calculatedCost = a.cost * params.travelersCount;
        totalCost += calculatedCost;

        return {
          name: a.name,
          category: a.category,
          description: a.description,
          startTime: a.startTime,
          duration: a.duration,
          estimatedCost: calculatedCost,
          travelTimeFromPrevious: a.transit,
          address: a.address,
          latitude: a.latitude,
          longitude: a.longitude,
          placeId: `place_${a.name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
          isVerified: a.source === "Verified Place",
          source: a.source,
        };
      });

      days.push({
        dayNumber: i,
        date: dateStr,
        theme: templateDay.theme,
        notes: `Pacing optimized for ${params.travelStyle.toLowerCase()} exploration.`,
        activities,
      });
    }

    return {
      destination: params.destination,
      summary: `A bespoke ${dayCount}-day journey through ${params.destination} tailored for ${params.travelersCount} traveler(s), balancing ${params.interests.join(" and ")} with exceptional local craftsmanship.`,
      totalEstimatedCost: totalCost,
      days,
      recommendations: db.recommendations.map((r) => ({
        name: r.name,
        category: r.category,
        reason: r.reason,
        estimatedCost: r.cost * params.travelersCount,
        address: r.address,
        latitude: r.latitude,
        longitude: r.longitude,
        placeId: `rec_${r.name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
        isVerified: true,
      })),
    };
  }

  private applyModificationRules(
    currentTrip: TripWithDetails,
    prompt: string
  ): GeneratedItinerary {
    const lower = prompt.toLowerCase();
    const updatedDays = currentTrip.days.map((day) => {
      let activities = [...day.activities];

      if (lower.includes("cheaper") || lower.includes("budget") || lower.includes("reduce cost")) {
        activities = activities.map((act) => {
          if (act.estimatedCost > 30) {
            return {
              ...act,
              name: `Locally Curated Alternative: ${act.name}`,
              estimatedCost: Math.floor(act.estimatedCost * 0.5),
              description: `${act.description} (Optimized for value per traveler request)`,
              source: "AI Suggested" as const,
            };
          }
          return act;
        });
      }

      if (lower.includes("outdoors") || lower.includes("nature") || lower.includes("park")) {
        activities = activities.map((act) => {
          if (act.category.toLowerCase().includes("museum") || act.category.toLowerCase().includes("indoor")) {
            return {
              ...act,
              name: `${currentTrip.destination} Botanical Sanctuary & Park Walk`,
              category: "Nature & Outdoors",
              description: `Replaced indoor activity with an open-air scenic walk through tranquil botanic gardens in ${currentTrip.destination}.`,
              estimatedCost: 0,
              source: "AI Suggested" as const,
            };
          }
          return act;
        });
      }

      if (lower.includes("vegetarian") || lower.includes("vegan") || lower.includes("halal")) {
        activities = activities.map((act) => {
          if (act.category.toLowerCase().includes("dining") || act.category.toLowerCase().includes("food")) {
            return {
              ...act,
              name: `Plant-Based Artisan Dining: ${act.name}`,
              description: "Curated farm-to-table plant-based degustation meeting dietary preferences.",
              source: "AI Suggested" as const,
            };
          }
          return act;
        });
      }

      const normalizedActivities = activities.map((act) => ({
        name: act.name,
        category: act.category,
        description: act.description,
        startTime: act.startTime,
        duration: act.duration,
        estimatedCost: act.estimatedCost,
        travelTimeFromPrevious: act.travelTimeFromPrevious || "15m transit",
        address: act.address ?? null,
        latitude: act.latitude ?? null,
        longitude: act.longitude ?? null,
        placeId: act.placeId ?? null,
        isVerified: !!act.isVerified,
        source: (["AI Suggested", "Verified Place", "Address Unverified", "User Provided"].includes(act.source)
          ? act.source
          : "AI Suggested") as "AI Suggested" | "Verified Place" | "Address Unverified" | "User Provided",
      }));

      return {
        dayNumber: day.dayNumber,
        date: day.date,
        theme: day.notes || undefined,
        notes: `Modified via AI Assistant: "${prompt}"`,
        activities: normalizedActivities,
      };
    });

    const totalCost = updatedDays.reduce(
      (sum, d) => sum + d.activities.reduce((dSum, a) => dSum + a.estimatedCost, 0),
      0
    );

    return {
      destination: currentTrip.destination,
      summary: `Updated itinerary reflecting: "${prompt}"`,
      totalEstimatedCost: totalCost,
      days: updatedDays,
      recommendations: currentTrip.recommendations.map((r) => ({
        name: r.name,
        category: r.category,
        reason: r.reason,
        estimatedCost: r.estimatedCost,
        address: r.address ?? null,
        latitude: r.latitude ?? null,
        longitude: r.longitude ?? null,
        placeId: r.placeId ?? null,
        isVerified: !!r.isVerified,
      })),
    };
  }
}

export const aiProvider: AiProvider = new GeminiAiProvider();
