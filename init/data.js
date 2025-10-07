let sampleListings = [
    {
      "title": "Cozy Studio near MG Road",
      "description": "Compact and comfy space in central Bangalore.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1684175656320-5c3f701c082c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 1200,
      "location": "Bangalore",
      "country": "India"
    },
    {
      "title": "Luxury Villa with Private Pool",
      "description": "Spacious villa ideal for families near Ubud.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1503174971373-b1f69850bded?q=80&w=913&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 25000,
      "location": "Ubud",
      "country": "Indonesia"
    },
    {
      "title": "Charming Cottage in Himachal Hills",
      "description": "Peaceful stay with mountain views.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?q=80&w=865&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 4500,
      "location": "Manali",
      "country": "India"
    },
    {
      "title": "Modern Apartment in Downtown Dubai",
      "description": "High-rise apartment with skyline view.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 22000,
      "location": "Dubai",
      "country": "UAE"
    },
    {
      "title": "Beach Shack by Palolem",
      "description": "Basic beachside stay with stunning sunsets.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 1800,
      "location": "Palolem, Goa",
      "country": "India"
    },
    {
      "title": "Rustic Cabin in the Canadian Rockies",
      "description": "Cabin retreat with wood interiors.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 9500,
      "location": "Banff",
      "country": "Canada"
    },
    {
      "title": "Elegant Apartment near Eiffel Tower",
      "description": "Classy Parisian flat with a view.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1661954372617-15780178eb2e?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 27500,
      "location": "Paris",
      "country": "France"
    },
    {
      "title": "Boutique Room in Jaipur Haveli",
      "description": "Live like royalty in a heritage home.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1726471809607-b7f016a1696e?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 3200,
      "location": "Jaipur",
      "country": "India"
    },
    {
      "title": "Sea View Condo in Phuket",
      "description": "Modern condo with beach access.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 10500,
      "location": "Phuket",
      "country": "Thailand"
    },
    {
      "title": "Eco Stay in Kerala Backwaters",
      "description": "Sustainable houseboat living experience.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 6800,
      "location": "Alleppey",
      "country": "India"
    },
    {
      "title": "Budget Hostel in Berlin",
      "description": "Youth hostel in the heart of the city.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1682377521753-58d1fd9fa5ce?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 1000,
      "location": "Berlin",
      "country": "Germany"
    },
    {
      "title": "Desert Camp under the Stars",
      "description": "Glamping in the Thar Desert dunes.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 3600,
      "location": "Jaisalmer",
      "country": "India"
    },
    {
      "title": "Penthouse with Tokyo Tower View",
      "description": "High-end apartment in central Tokyo.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1575517111478-7f6afd0973db?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 30000,
      "location": "Tokyo",
      "country": "Japan"
    },
    {
      "title": "Lakeside Retreat in Pokhara",
      "description": "Quiet home with lake and mountain view.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 3500,
      "location": "Pokhara",
      "country": "Nepal"
    },
    {
      "title": "Skylit Flat in New York City",
      "description": "Loft with views of the Empire State.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?q=80&w=881&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 27000,
      "location": "Manhattan, NYC",
      "country": "USA"
    },
    {
      "title": "Surf Shack in Bali",
      "description": "Minimalistic hut near the surf break.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1748063578185-3d68121b11ff?q=80&w=746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 2100,
      "location": "Canggu",
      "country": "Indonesia"
    },
    {
      "title": "Artistic Loft in Barcelona",
      "description": "Boho-style loft in the Gothic Quarter.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1661883982941-50af7720a6ff?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 9800,
      "location": "Barcelona",
      "country": "Spain"
    },
    {
      "title": "Traditional Ryokan in Kyoto",
      "description": "Authentic Japanese stay with futon bedding.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1661964475795-f0cb85767a88?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 13000,
      "location": "Kyoto",
      "country": "Japan"
    },
    {
      "title": "Homestay with Tea Garden Views",
      "description": "Local stay among Darjeeling’s tea estates.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1733413788848-6f9e0c1c414c?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 2800,
      "location": "Darjeeling",
      "country": "India"
    },
    {
      "title": "Historic Home in Florence",
      "description": "Stay inside a restored 18th-century home.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1712806375405-c666c772ea75?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 11000,
      "location": "Florence",
      "country": "Italy"
    },
    {
      "title": "Minimal Flat in Seoul",
      "description": "Clean and modern apartment near Myeongdong.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 7500,
      "location": "Seoul",
      "country": "South Korea"
    },
    {
      "title": "Budget Room in Colombo",
      "description": "Simple room near the railway station.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1719887805632-de5be825f72b?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 1500,
      "location": "Colombo",
      "country": "Sri Lanka"
    },
    {
      "title": "Scenic Cabin in Icelandic Wilderness",
      "description": "Remote cabin with thermal bath access.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1661883964999-c1bcb57a7357?q=80&w=828&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 18000,
      "location": "Selfoss",
      "country": "Iceland"
    },
    {
      "title": "Mountain View Flat in Zurich",
      "description": "Apartment with Alps view and balcony.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1756081778258-5e90c8a9b00c?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 14500,
      "location": "Zurich",
      "country": "Switzerland"
    },
    {
      "title": "Traditional Cottage in Ooty",
      "description": "Quiet and cozy hillside cottage.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 3200,
      "location": "Ooty",
      "country": "India"
    },
    {
      "title": "Rooftop Studio in Athens",
      "description": "Studio with Acropolis views.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1607567618395-62fc2d132c3e?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 6200,
      "location": "Athens",
      "country": "Greece"
    },
    {
      "title": "Palace Stay in Udaipur",
      "description": "Regal experience with lake views.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 29500,
      "location": "Udaipur",
      "country": "India"
    },
    {
      "title": "Compact Room near Khao San Road",
      "description": "Backpacker’s room near nightlife.",
      "image": {
        filename : "listingimage",
        url : "https://plus.unsplash.com/premium_photo-1682377521724-ececd24a83b4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 1200,
      "location": "Bangkok",
      "country": "Thailand"
    },
    {
      "title": "Designer Loft in Cape Town",
      "description": "Trendy loft near the V&A Waterfront.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?q=80&w=867&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 8900,
      "location": "Cape Town",
      "country": "South Africa"
    },
    {
      "title": "Quiet Stay in Lonavala Hills",
      "description": "Hillview homestay perfect for weekends.",
      "image": {
        filename : "listingimage",
        url : "https://images.unsplash.com/photo-1602075432748-82d264e2b463?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      "price": 3100,
      "location": "Lonavala",
      "country": "India"
    }
];

module.exports = { data : sampleListings };