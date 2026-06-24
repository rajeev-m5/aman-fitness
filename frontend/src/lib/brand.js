export const BRAND = {
    name: "Aman Fitness Gym & Spa",
    short: "Aman Fitness",
    logo: "AF",
    tagline: "Commit to Be Fit",
    owner: "Aman Panwar",
    instagram: "aman_fitness_gym_spa",
    instagramUrl: "https://instagram.com/aman_fitness_gym_spa",
    whatsappNumber: "919849245376", // +91 98492 45376
    whatsappDisplay: "+91 98492 45376",
    phoneTel: "+919849245376",
    address: "Hayathnagar Main Road, Hythabad, Rangareddy – 509217, Telangana",
    addressShort: "Hayathnagar, Rangareddy, Telangana",
    hours: "Mon–Sun  5:00 AM – 10:00 PM",
    mapShareLink: "https://maps.app.goo.gl/LtM5EssZuXoLf9Hx5",
    mapEmbedSrc:
        "https://www.google.com/maps?q=Aman+Fitness+Gym+Spa+Hayathnagar+Rangareddy+Telangana+509217&output=embed",
    rating: 4.1,
    yearsInBusiness: 4,
    membersCount: 500,
    trainersCount: 10,
    programsCount: 6,
};

export const waUrl = (msg = "Hi Aman Fitness Gym & Spa, I'm interested in a membership.") =>
    `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const IMAGES = {
    hero: "https://images.pexels.com/photos/33360904/pexels-photo-33360904.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1080&w=1920",
    about: "https://images.pexels.com/photos/33360899/pexels-photo-33360899.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=600",
    whyParallax:
        "https://images.pexels.com/photos/4164772/pexels-photo-4164772.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1920",
    gallery: [
        "https://images.pexels.com/photos/4164772/pexels-photo-4164772.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/4162477/pexels-photo-4162477.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/116078/pexels-photo-116078.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
        "https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900",
    ],
    trainers: [
        "https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
        "https://images.pexels.com/photos/10960029/pexels-photo-10960029.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
        "https://images.pexels.com/photos/4164844/pexels-photo-4164844.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
        "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
    ],
};
