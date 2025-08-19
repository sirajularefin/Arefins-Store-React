const productData = [
    {
        id: 1,
        title: 'iPhone 14 Plus Purple',
        image: '/img/products/iPhone-14-Plus-Purple-4228.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 2,
        title: 'Apple Homepod Mini',
        image: '/img/products/1525-22360.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Other',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 3,
        title: 'Alpine Blue',
        image: '/img/products/Alpine-Blue-3770.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Other',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 4,
        title: 'Anker Soundcore Space Q45 Blue',
        image: '/img/products/Anker-Soundcore-Space-Q45-Blue-5028.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Headphones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 5,
        title: 'iPad 10.9 10th Gen',
        image: '/img/products/iPad-10.9-10th-Gen---2022-Pink-7331.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Tablets',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 6,
        title: 'ASUS Vivobook 15 X1504VA',
        image: '/img/products/ASUS-Vivobook-15-X1504VA-13th-Gen-Intel-Core-i5-1335U-Intel-Iris-Xe-Graphics--15.6-FHD-Laptop-a-4615.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Laptops',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 7,
        title: 'iPhone 14 Plus Blue',
        image: '/img/products/iPhone-14-Plus-Blue-5074.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 8,
        title: 'ASUS Zenbook 14X',
        image: '/img/products/ASUS-Zenbook-14X-a-6421.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Laptops',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 9,
        title: 'Cyan',
        image: '/img/products/Cyan-7860.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Other',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 10,
        title: 'Galaxy A54 5G',
        image: '/img/products/Galaxy-A54-5G-Violet-7400.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 11,
        title: 'Joyroom 10000mAh 22.5W',
        image: '/img/products/Joyroom-JR-QP191-Portable-Powerbank-External-Battery-Charger-10000mAh-22.5W-a-4027.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Power Banks',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 12,
        title: 'HONOR Pad 8',
        image: '/img/products/HONOR-Pad-8-5652.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Tablets',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 13,
        title: 'Huawei Band 8 Black',
        image: '/img/products/Huawei-Band-8-Black-6909.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smartwatches',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 14,
        title: 'iPad 10.9 10th Gen 2022 Blue',
        image: '/img/products/iPad-10.9-10th-Gen---2022-Blue-2942.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Tablets',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 15,
        title: 'Pixel 8 Hazel',
        image: '/img/products/Pixel-8-Hazel-8910.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 16,
        title: 'REDMAGIC 9 Pro',
        image: '/img/products/ZTE-Nubia-REDMAGIC-9-Pro-Cyclone-4391.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 17,
        title: 'iPhone 14 Plus',
        image: '/img/products/iPhone-14-Plus-Red-5017.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 18,
        title: 'Redmi Note 12 4G',
        image: '/img/products/Redmi-Note-12-4G---INT-Ice-Blue-2347.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 19,
        title: 'iPhone 15 Plus 4',
        image: '/img/products/iPhone-15-Plus-(4)-7443.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 20,
        title: 'Redmi Note 13 Pro',
        image: '/img/products/Redmi-Note-13-Pro-Blue-3393.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 21,
        title: 'Joyroom 20000mAh 22.5W',
        image: '/img/products/Joyroom-JR-QP191-Portable-Powerbank-External-Battery-Charger-10000mAh-22.5W-b-7783.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Power Banks',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 22,
        title: 'NOKIA 2660',
        image: '/img/products/NOKIA-2660-Red-up-1549.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 23,
        title: 'NOTHING phone 2',
        image: '/img/products/NOTHING-phone-(2a)-Black-7194.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 24,
        title: 'OPPO F21s Pro Signature',
        image: '/img/products/OPPO-F21s-Pro-Signature-7494.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 25,
        title: 'iPhone 15 Plus 2',
        image: '/img/products/iPhone-15-Plus-(2)-7161.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 26,
        title: 'Pixel 8 Mint',
        image: '/img/products/Pixel-8-Mint-1800.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 27,
        title: 'Pixel 8',
        image: '/img/products/Pixel-8-Obsidian-4378.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    {
        id: 28,
        title: 'Pixel 8',
        image: '/img/products/Pixel-8-Rose-7518.png',
        price: {
            original: 2750,
            discounted: 2300
        },
        rating: {
            average: 2.0,
            totalReviews: 52677
        },
        category: 'Smart Phones',
        date: new Date('2024-04-20T12:00:00'),
        labels: ["hot"],
        wishList: true,
        availability: true,
        isFlashSale: true,
        recommendedForUser: true
    },
    
]

export default productData;