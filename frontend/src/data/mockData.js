export const sampleProviders = [
  { id: 1, name: "Alex Johnson", specialty: "Scam Prevention", rating: 4.9, reviews: 324, bio: "10+ years in fraud prevention", verified: true, price: 49.99, category: "fraud", image: null },
  { id: 2, name: "Maria Garcia", specialty: "Fake News Detection", rating: 4.8, reviews: 256, bio: "Journalist & fact-checker", verified: true, price: 39.99, category: "media", image: null },
  { id: 3, name: "David Chen", specialty: "Cybersecurity", rating: 4.95, reviews: 512, bio: "Former government cybersecurity analyst", verified: true, price: 79.99, category: "cyber", image: null },
  { id: 4, name: "Sarah Williams", specialty: "Financial Fraud", rating: 4.85, reviews: 178, bio: "Certified fraud examiner (CFE)", verified: true, price: 59.99, category: "fraud", image: null },
  { id: 5, name: "James Martinez", specialty: "Digital Safety", rating: 4.7, reviews: 234, bio: "Digital literacy educator", verified: true, price: 34.99, category: "digital", image: null },
  { id: 6, name: "Emma Anderson", specialty: "Identity Theft", rating: 4.92, reviews: 287, bio: "Identity theft recovery specialist", verified: true, price: 69.99, category: "identity", image: null },
];

export const sampleOffers = [
  { id: 1, title: "50% Off Scam Prevention", discount: 50, originalPrice: 99.99, expiresIn: "2 days", claims: 85, maxClaims: 100, category: "fraud" },
  { id: 2, title: "Free Cybersecurity Audit", discount: 100, originalPrice: 79.99, expiresIn: "5 days", claims: 43, maxClaims: 50, category: "cyber" },
  { id: 3, title: "Bundle: 3 Courses for ₹999", discount: 45, originalPrice: 179.97, expiresIn: "7 days", claims: 234, maxClaims: 500, category: "bundle" },
  { id: 4, title: "30% Off Premium (First Month)", discount: 30, originalPrice: 9.99, expiresIn: "3 days", claims: 789, maxClaims: 1000, category: "premium" },
  { id: 5, title: "New User: 70% Off First Session", discount: 70, originalPrice: 49.99, expiresIn: "30 days", claims: 1205, maxClaims: 5000, category: "new-user" },
];

export const sampleServices = [
  { id: 1, title: "Scam Prevention Consultation", provider: sampleProviders[0], category: "fraud", price: 49.99, rating: 4.9, reviews: 124, description: "One-on-one session to identify and prevent scams in your daily life." },
  { id: 2, title: "Fake News Detection Workshop", provider: sampleProviders[1], category: "media", price: 39.99, rating: 4.8, reviews: 98, description: "Learn to identify misinformation and verify sources effectively." },
  { id: 3, title: "Personal Cybersecurity Audit", provider: sampleProviders[2], category: "cyber", price: 79.99, rating: 4.95, reviews: 201, description: "Comprehensive review of your digital security posture." },
  { id: 4, title: "Financial Fraud Protection Plan", provider: sampleProviders[3], category: "fraud", price: 59.99, rating: 4.85, reviews: 87, description: "Protect your finances from fraud with expert guidance." },
  { id: 5, title: "Digital Safety for Seniors", provider: sampleProviders[4], category: "digital", price: 34.99, rating: 4.7, reviews: 156, description: "Tailored digital safety training for older adults." },
  { id: 6, title: "Identity Theft Recovery", provider: sampleProviders[5], category: "identity", price: 69.99, rating: 4.92, reviews: 143, description: "Step-by-step guidance to recover from identity theft." },
];

export const sampleTestimonials = [
  { id: 1, name: "Priya Sharma", role: "Small Business Owner", text: "TrustWithVS helped me identify a major phishing attempt that could have cost my business thousands. The experts here are truly world-class.", rating: 5 },
  { id: 2, name: "Rajesh Kumar", role: "Senior Citizen", text: "After nearly falling for a phone scam, I found this platform. The digital safety coach was patient and incredibly helpful.", rating: 5 },
  { id: 3, name: "Ananya Patel", role: "Journalist", text: "The fake news detection resources here are invaluable for my work. I use them daily to verify information.", rating: 5 },
];
