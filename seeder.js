const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        "productName": "6 inch Round Disposable Plates",
        "productPrice": 40,
        "category": "Plates",
        "sizesAvailable": [
            { "size": 25, "price": 40 },
            { "size": 50, "price": 80 },
            { "size": 75, "price": 120 },
            { "size": 100, "price": 160 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771664584/Untitled_design_2_1_dgkj0t.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571401/6R_1_ge2kom.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571400/6R_2_c5jntr.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571401/6R_3_jdkgtw.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571399/6R_4_orkxey.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.026,
            "plasticUse": 0,
            "plasticAvoided": 12,
            "paraliUsed": 18
        },
        "details": {
            "description": {
                "heading": "Compact & Eco-Friendly 6 inch Round Plate",
                "primaryContent": "The perfect little plate for appetizers, desserts, and sides. Our ZeStraw 6-inch round plate is made from rice straw and rice husk, ideal for serving samosas, pastries, chaat, or sweet treats. Small but sturdy, it handles hot and cold foods without breaking or getting soggy.",
                "secondaryContent": "Great for parties, picnics, or whenever you need a reliable small plate. Oil and water-resistant, so saucy snacks stay put. They're also microwave, freezer, and oven safe—perfect for reheating or chilling portions"
            },
            "keyFeatures": [
                "Fully compostable",
                "100% natural, non-toxic, and chlorine-free",
                "Oil and water-resistant",
                "Microwave, freezer, and oven safe",
                "Sturdy, spillproof, and won't get soggy",
                "Ideal for parties, picnics, events, gatherings, and catering"
            ]
        },
        "faqs": [
            {
                "question": "Is it suitable for oily food?",
                "answer": "Yes, it is oil and grease resistant."
            },
            {
                "question": "How long does it take to decompose?",
                "answer": "It decomposes naturally within 60–90 days."
            }
        ],
        "stock": 100
    },

    {
        "productName": "6 inch Square Disposable Plates",
        "productPrice": 50,
        "category": "Plates",
        "sizesAvailable": [
            { "size": 25, "price": 50 },
            { "size": 50, "price": 100 },
            { "size": 75, "price": 150 },
            { "size": 100, "price": 200 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771664586/Untitled_design_1_1_uk2uib.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571581/6S_it9xqh.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571582/6S_2_y7cdzh.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571581/6S_4_nb98tp.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571577/6S_3_bkflnj.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.034,
            "plasticUse": 0,
            "plasticAvoided": 16,
            "paraliUsed": 24
        },
        "details": {
            "description": {
                "heading": "Modern 6 inch Square Eco Plate",
                "primaryContent": "Sometimes the best things come in small, square packages. Our 6-inch square plate is perfect for appetizers, desserts, snacks, or that single piece of cake you promised yourself.",
                "secondaryContent": "Made from rice straw and rice husk, this compact plate handles samosas, brownies, spring rolls, or fruit salads without getting soggy or falling apart. Sturdy, stylish, and ready for hot pakoras or cold desserts whenever you are."
            },
            "keyFeatures": [
                "Fully compostable",
                "100% natural, non-toxic, and chlorine-free",
                "Oil and water-resistant",
                "Microwave, freezer, and oven safe",
                "Sturdy, spillproof, and won't get soggy",
                "Ideal for parties, picnics, events, gatherings,daily dining and catering"
            ]
        },
        "faqs": [
            {
                "question": "Does it bend under weight?",
                "answer": "No, it is designed with reinforced edges for strength."
            },
            {
                "question": "Is it freezer safe?",
                "answer": "Yes, it can handle cold storage."
            }
        ],
        "stock": 100
    },

    {
        "productName": "12 inch Round Disposable Plates",
        "productPrice": 75,
        "category": "Plates",
        "sizesAvailable": [
            { "size": 25, "price": 75 },
            { "size": 50, "price": 150 },
            { "size": 75, "price": 225 },
            { "size": 100, "price": 300 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771664584/Untitled_design_4_1_d1mzft.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571742/12R_2_dpakwn.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571746/12R_3_kceukw.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571746/12R_4_fgqnhc.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571817/12R_1_xtocb1.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.050,
            "plasticUse": 0,
            "plasticAvoided": 30,
            "paraliUsed": 36
        },
        "details": {
            "description": {
                "heading": "Large Eco-Friendly 12 inch Round Dining Plate",
                "primaryContent": "The ultimate dinner plate for eco-conscious dining. Our Zestraw 12-inch round plate is made from rice straw and rice husk, perfect for serving full meals, biryanis, thalis, pasta, grills, or family-style portions. Large, sturdy, and dependable—it handles generous servings without bending, breaking, or getting soggy.",
                "secondaryContent": "Great for dinner parties, weddings, catering events, or everyday meals where you need a reliable, full-sized plate. Oil and water-resistant, so even the sauciest curries and gravies stay contained. They're also microwave, freezer, and oven safe—ideal for reheating leftovers or serving hot-from-the-oven dishes."
            },
            "keyFeatures": [
                "Fully compostable",
                "100% natural, non-toxic, and chlorine-free",
                "Oil and water-resistant",
                "Microwave, freezer, and oven safe",
                "Sturdy, spillproof, and won't get soggy",
                "Ideal for parties, picnics, events, gatherings, daily dining and catering"
            ]
        },
        "faqs": [
            {
                "question": "Can it hold gravy items?",
                "answer": "Yes, it is leak-resistant and suitable for gravy and oily foods."
            },
            {
                "question": "Is it suitable for catering?",
                "answer": "Yes, it is designed for bulk and event usage."
            }
        ],
        "stock": 100
    },

    {
        "productName": "12 inch Square Disposable Plates",
        "productPrice": 85,
        "category": "Plates",
        "sizesAvailable": [
            { "size": 25, "price": 85 },
            { "size": 50, "price": 170 },
            { "size": 75, "price": 255 },
            { "size": 100, "price": 340 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771667656/Untitled_design_5_1_dy4rrp.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571882/12S_iarfx3.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571884/12S_2_hwjfp7.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571883/12S_4_yij4qs.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770571884/12S_3_i59ztb.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.055,
            "plasticUse": 0,
            "plasticAvoided": 30,
            "paraliUsed": 36
        },
        "details": {
            "description": {
                "heading": "Premium 12 Inch Square Eco Plate for Full Meals",
                "primaryContent": "Give your meals a modern edge with our 12-inch square plate. Spacious, sleek, and surprisingly sturdy, it's made from rice straw and rice husk to handle everything from loaded thalis to pasta nights without breaking or bending.",
                "secondaryContent": "The square shape isn't just for looks—it fits better in delivery bags, stacks neatly, and gives you more usable surface area for plating. From biryanis to BBQ platters, this plate takes on hot, cold, and messy foods with ease. Plus, it's made from agricultural waste, so you're turning farm leftovers into functional tableware."
            },
            "keyFeatures": [
                "Fully compostable",
                "100% natural, non-toxic, and chlorine-free",
                "Oil and water-resistant",
                "Microwave, freezer, and oven safe",
                "Sturdy, spillproof, and won't get soggy",
                "Ideal for parties, picnics, events, gatherings, daily dining and catering"
            ]
        },
        "faqs": [
            {
                "question": "Does the square shape affect strength?",
                "answer": "No, it is engineered with reinforced corners to prevent bending."
            },
            {
                "question": "Is it safe for hot food?",
                "answer": "Yes, it can handle hot meals without deformation."
            }
        ],
        "stock": 100
    },

    {
        "productName": "120ml Disposable Bowl",
        "productPrice": 25,
        "category": "Bowls",
        "sizesAvailable": [
            { "size": 25, "price": 25 },
            { "size": 50, "price": 50 },
            { "size": 75, "price": 75 },
            { "size": 100, "price": 100 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771663057/Untitled_design_5_wfnwi4.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573620/B120_zsilg9.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573616/B120_2_tcfzcm.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573615/B120_3_y5djuj.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.026,
            "plasticUse": 0,
            "plasticAvoided": 12,
            "paraliUsed": 18
        },
        "details": {
            "description": {
                "heading": "Compact Eco Serving Bowl",
                "primaryContent": "Perfect for dips, sauces, desserts, or that extra serving of chutney that makes everything better. Zestraw 120ml bowl is made from rice straw and rice husk, giving you a sturdy little companion for all your snacking and serving needs.",
                "secondaryContent": "Whether you're dishing out gulab jamun, ice cream, raita, or salsa, this bowl holds its shape and doesn't leak. Great for parties, picnics, or those nights when you just want to enjoy your food without worrying about cleanup. Made from agricultural waste, so every bowl you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Ideal for parties, events, catering, and everyday use",
                "Sturdy and spillproof, won't get soggy"
            ]
        },
        "faqs": [
            {
                "question": "Can it hold liquid items?",
                "answer": "Yes, it is designed to handle light liquids and semi-solid food."
            },
            {
                "question": "Is it suitable for events?",
                "answer": "Yes, it is perfect for catering and tasting portions."
            }
        ],
        "stock": 100
    },

    {
        "productName": "180ml Disposable Bowl",
        "productPrice": 35,
        "category": "Bowls",
        "sizesAvailable": [
            { "size": 25, "price": 35 },
            { "size": 50, "price": 70 },
            { "size": 75, "price": 105 },
            { "size": 100, "price": 140 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771663057/Untitled_design_6_t2nmrz.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573608/B180_dbtyhf.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573611/B180_2_qbwb1n.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573607/B180_3_okelcq.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.030,
            "plasticUse": 0,
            "plasticAvoided": 16,
            "paraliUsed": 24
        },
        "details": {
            "description": {
                "heading": "Compact Eco Eco Bowl",
                "primaryContent": "The just-right bowl for soups, snacks, and sides. Zestraw 180ml bowl is made from rice straw and rice husk, offering the perfect balance between compact and generous. It's sturdy, dependable, and ready for everything from dal and soup to fruit salad, pasta, or a scoop of kulfi.",
                "secondaryContent": "Whether you're serving hot rasam, cold yogurt, or a side of pickles, this bowl keeps its shape and doesn't leak. Great for everyday meals, office lunches, or gatherings where you need a reliable mid-sized bowl. Made from agricultural waste, so every bowl you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Ideal for parties, events, catering, and everyday use",
                "Sturdy and spillproof, won't get soggy"
            ]
        },
        "faqs": [
            {
                "question": "Can it handle hot food?",
                "answer": "Yes, it is suitable for hot and semi-liquid items."
            },
            {
                "question": "Is it reusable?",
                "answer": "It can be reused lightly but is designed for compostable disposal."
            }
        ],
        "stock": 100
    },

    {
        "productName": "250ml Disposable Bowl",
        "productPrice": 45,
        "category": "Bowls",
        "sizesAvailable": [
            { "size": 25, "price": 45 },
            { "size": 50, "price": 90 },
            { "size": 75, "price": 135 },
            { "size": 100, "price": 180 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771663057/Untitled_design_4_t5gtph.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573605/B250_qevrvw.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573608/B250_2_l8wfod.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573607/B250_3_l52wur.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.035,
            "plasticUse": 0,
            "plasticAvoided": 19,
            "paraliUsed": 30
        },
        "details": {
            "description": {
                "heading": "Versatile Eco-Friendly Bowl",
                "primaryContent": "The versatile bowl for hearty servings and comfort food. Zestraw 250ml bowl is made from rice straw and rice husk, built to handle generous portions of rice, noodles, curries, or desserts. Sturdy enough for hot khichdi, robust enough for chilled kheer—this bowl does it all.",
                "secondaryContent": "Whether you're serving steaming pho, creamy mac and cheese, or a layered trifle, this bowl holds strong without getting soggy or leaking. Perfect for family dinners, meal prep, outdoor events, or catering where you need a dependable, all-purpose bowl. Made from agricultural waste, so every bowl you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Ideal for parties, events, catering, and everyday use",
                "Sturdy and spillproof, won't get soggy"
            ]
        },
        "faqs": [
            {
                "question": "Does it soften with liquids?",
                "answer": "No, it maintains structure for regular serving durations."
            },
            {
                "question": "Is it suitable for takeaway?",
                "answer": "Yes, it works well for takeaway packaging."
            }
        ],
        "stock": 100
    },

    {
        "productName": "500ml Disposable Bowl",
        "productPrice": 60,
        "category": "Bowls",
        "sizesAvailable": [
            { "size": 25, "price": 60 },
            { "size": 50, "price": 120 },
            { "size": 75, "price": 180 },
            { "size": 100, "price": 240 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771663056/Untitled_design_3_uhjvkz.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573604/B500_1_wsuppd.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573608/B500_2_begwz9.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573607/B500_3_gemdph.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.040,
            "plasticUse": 0,
            "plasticAvoided": 24,
            "paraliUsed": 35
        },
        "details": {
            "description": {
                "heading": "Large Heavy-Duty Eco Bowl",
                "primaryContent": "The big bowl for big appetites and generous servings. Zestraw 500ml bowl is made from rice straw and rice husk, designed to handle full meals, family portions, and everything in between. From steaming biryani and loaded burrito bowls to hearty salads and dessert spreads—this bowl is built for serious eating.",
                "secondaryContent": "Whether you're serving ramen with all the toppings, a mountain of pasta, or a family-sized helping of curd rice, this bowl stays strong without bending, leaking, or getting soggy. Perfect for meal prep, potlucks, catering, or those days when a small portion just won't cut it. Made from agricultural waste, so every bowl you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Ideal for parties, events, catering, and everyday use",
                "Sturdy and spillproof, won't get soggy"
            ]
        },
        "faqs": [
            {
                "question": "Can it hold heavy meals?",
                "answer": "Yes, it is engineered for heavy and dense food servings."
            },
            {
                "question": "Is it freezer safe?",
                "answer": "Yes, it can handle cold storage conditions."
            }
        ],
        "stock": 100
    },

    {
        "productName": "2-Section Disposable Plates",
        "productPrice": 40,
        "category": "Section Plates",
        "sizesAvailable": [
            { "size": 25, "price": 40 },
            { "size": 50, "price": 80 },
            { "size": 75, "price": 120 },
            { "size": 100, "price": 160 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771664585/Untitled_design_3_1_bhvx3j.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607744/2-S8_2_bzcvb6.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607747/2-S8_3_zrqqzt.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607742/2-S8_1_udisi6.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.055,
            "plasticUse": 0,
            "plasticAvoided": 30,
            "paraliUsed": 50
        },
        "details": {
            "description": {
                "heading": "Dual-Compartment Eco Plate",
                "primaryContent": "The straightforward plate for meals that just need a divide. Our Zestraw 2 compartment plate is made from rice straw and rice husk, with generous portions on both sides and a clean divider down the middle. Whether you're serving dal rice, pasta with salad, or burger and fries, this plate keeps everything in its place. Sturdy enough for wet curries and saucy dishes, spacious enough for satisfying portions.",
                "secondaryContent": "Perfect for quick dinners, office lunches, food stalls, or casual restaurants. Made from agricultural waste, so every plate you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Ideal for parties, events, catering, and everyday use",
                "Sturdy and spillproof, won't get soggy"
            ]
        },
        "faqs": [
            {
                "question": "Does food mix between sections?",
                "answer": "No, the divider is reinforced to prevent mixing."
            },
            {
                "question": "Is it suitable for gravy?",
                "answer": "Yes, it is oil and moisture resistant."
            }
        ],
        "stock": 100
    },

    {
        "productName": "3-Section 7 inch Disposable Plates",
        "productPrice": 45,
        "category": "Section Plates",
        "sizesAvailable": [
            { "size": 25, "price": 45 },
            { "size": 50, "price": 90 },
            { "size": 75, "price": 135 },
            { "size": 100, "price": 180 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771667656/Untitled_design_8_solfwi.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607721/3-S7_3_k6fl0w.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607719/3-S7_2_ssaavr.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607718/3-S7_1_dnakme.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.066,
            "plasticUse": 0,
            "plasticAvoided": 30,
            "paraliUsed": 36
        },
        "details": {
            "description": {
                "heading": "Compact 3-Compartment Plate",
                "primaryContent": "The compact plate for kids, snacks, and light meals. Zestraw 7-inch 3 section compartment plate is made from rice straw and rice husk, perfectly sized for smaller servings and quick bites. Great for children's meals, appetizer samplers, breakfast plates, or portion-controlled dining—everything stays neat and separate.",
                "secondaryContent": "Whether you're packing a toddler's lunch with rice, dal, and veggies, serving idli with sambar and chutney, or offering a trio of dips and snacks at a party, this plate makes mealtime easy and mess-free. Sturdy enough for saucy foods, small enough to fit little hands. Perfect for kids' parties, daycare, picnics, or anytime you need a right-sized solution."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for parties, events, catering, and everyday use"
            ]
        },
        "faqs": [
            {
                "question": "Can it hold semi-liquid food?",
                "answer": "Yes, each section is moisture resistant."
            },
            {
                "question": "Is it sturdy enough for events?",
                "answer": "Yes, it is designed for catering and gatherings."
            }
        ],
        "stock": 100
    },

    {
        "productName": "3-Section 11 inch Disposable Plates",
        "productPrice": 55,
        "category": "Section Plates",
        "sizesAvailable": [
            { "size": 25, "price": 55 },
            { "size": 50, "price": 110 },
            { "size": 75, "price": 165 },
            { "size": 100, "price": 220 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771667655/Untitled_design_7_kfpq6g.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607726/3-S11_2_t6uydv.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607724/3-S11_1_ls2opk.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607727/3-S11_3_dfisag.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.078,
            "plasticUse": 0,
            "plasticAvoided": 40,
            "paraliUsed": 46
        },
        "details": {
            "description": {
                "heading": "Large 3-Compartment Dining Plate",
                "primaryContent": "The full-sized plate for complete meals with room to spare. Our 11-inch 3-section compartment plate is made from rice straw and rice husk, offering generous portions while keeping your meal organized. Perfect for dinner plates, combo meals, catering spreads, or anytime you want mains and sides in their own space.",
                "secondaryContent": "Whether you're serving biryani with raita and salad, grilled chicken with rice and vegetables, or a breakfast plate with eggs, toast, and hash browns, this plate handles it all without mixing flavors. Sturdy enough for heavy, saucy dishes and spacious enough for hearty appetites. Ideal for restaurants, events, office cafeterias, and family dinners where everyone gets a balanced, satisfying plate."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for parties, events, catering, and everyday use"
            ]
        },
        "faqs": [
            {
                "question": "Does it bend with heavy food?",
                "answer": "No, it has reinforced structure for heavy servings."
            },
            {
                "question": "Is it eco-friendly certified?",
                "answer": "Yes, it is made from biodegradable agricultural fibers."
            }
        ],
        "stock": 100
    },

    {
        "productName": "4-Section Disposable Plates",
        "productPrice": 65,
        "category": "Section Plates",
        "sizesAvailable": [
            { "size": 25, "price": 65 },
            { "size": 50, "price": 130 },
            { "size": 75, "price": 195 },
            { "size": 100, "price": 260 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771667655/Untitled_design_9_a3zszs.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607731/4-S_2_azi6ck.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607734/4-S_3_qu04x0.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607730/4-S_1_xhvvyi.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.055,
            "plasticUse": 0,
            "plasticAvoided": 34,
            "paraliUsed": 38
        },
        "details": {
            "description": {
                "heading": "Four-Compartment Eco Plate",
                "primaryContent": "The practical plate for balanced, hassle-free meals. Made from rice straw and rice husk, it provides a smart layout for mains, sides, and accompaniments. Ideal for quick lunches, combo meals, school cafeterias, or anytime you want everything neatly separated on one plate.",
                "secondaryContent": "Serve rice with multiple curries, grilled protein with veggies and mash, or food stall samplers with ease. This sturdy plate holds gravies, sauces, and hot dishes without bending or leaking. Perfect for meal prep, office lunches, events, and busy weeknights when you need a complete meal sorted fast."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for parties, events, catering, and everyday use"
            ]
        },
        "faqs": [
            {
                "question": "Is it suitable for buffet service?",
                "answer": "Yes, it is designed for event catering and buffet systems."
            },
            {
                "question": "Can it handle hot curries?",
                "answer": "Yes, it is resistant to heat and moisture."
            }
        ],
        "stock": 100
    },

    {
        "productName": "5-Section Disposable Plates",
        "productPrice": 80,
        "category": "Section Plates",
        "sizesAvailable": [
            { "size": 25, "price": 80 },
            { "size": 50, "price": 160 },
            { "size": 75, "price": 240 },
            { "size": 100, "price": 320 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771667655/Untitled_design_6_1_cy1gqv.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607736/5-S_1_zcjmxk.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607740/5-S_3_myhl4d.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770607738/5-S_2_fkq582.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.065,
            "plasticUse": 0,
            "plasticAvoided": 40,
            "paraliUsed": 45
        },
        "details": {
            "description": {
                "heading": "Fantastic 5-Compartment Meal Plate",
                "primaryContent": "The all-in-one plate that keeps everything in its place. Zestraw 5 section compartment plate is made from rice straw and rice husk, designed for those who like their meals organized and complete. Perfect for thalis, bento-style lunches, school meals, or any spread where variety is key—rice, dal, sabzi, salad, and pickle all get their own spot.",
                "secondaryContent": "Whether you're serving a traditional Indian thali, a balanced lunch plate, or a sampler platter at an event, this plate keeps flavors separate and portions neat. Sturdy enough to handle curries, gravies, and saucy dishes without leaking or cross-contamination. Great for catering, events, meal services, or everyday family dinners where everyone wants a little bit of everything."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for thalis, school lunches, catering, events, and meal services"
            ]
        },
        "faqs": [
            {
                "question": "Does the plate stay firm under heavy meals?",
                "answer": "Yes, it is engineered for full meal loads without bending."
            },
            {
                "question": "Is it environmentally safe?",
                "answer": "Yes, it is fully biodegradable and plastic-free."
            }
        ],
        "stock": 100
    },

    {
        "productName": "150ml Disposable Chai-Cups",
        "productPrice": 40,
        "category": "Cups",
        "sizesAvailable": [
            { "size": 25, "price": 40 },
            { "size": 50, "price": 80 },
            { "size": 75, "price": 120 },
            { "size": 100, "price": 160 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771663057/Untitled_design_1_iknmzv.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573606/chai_cup_2_upmx4d.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573605/chai_cup_1_ognuxx.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.045,
            "plasticUse": 0,
            "plasticAvoided": 34,
            "paraliUsed": 38
        },
        "details": {
            "description": {
                "heading": "Eco-Friendly Chai Cup",
                "primaryContent": "The perfect cup for your daily chai, coffee, or hot beverages. Our 150ml cup is made from rice straw and rice husk, designed to hold heat without getting soggy or losing shape. Whether it's morning masala chai, filter coffee, or a shot of espresso, this cup delivers a sturdy, reliable hold. Leak-proof and heat-resistant, it's ideal for tea stalls, offices, events, or home use when you want convenience without compromise.",
                "secondaryContent": "Great for parties, catering, or everyday sipping. Made from agricultural waste, so every cup you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for tea stalls, offices, events, and daily use"
            ]
        },
        "faqs": [
            {
                "question": "Can it hold boiling tea?",
                "answer": "Yes, it is designed to handle hot beverages safely."
            },
            {
                "question": "Does it leak from the bottom?",
                "answer": "No, it has a reinforced base for leak resistance."
            }
        ],
        "stock": 100
    },

    {
        "productName": "250ml Disposable Juice-Glass",
        "productPrice": 55,
        "category": "Cups",
        "sizesAvailable": [
            { "size": 25, "price": 55 },
            { "size": 50, "price": 110 },
            { "size": 75, "price": 165 },
            { "size": 100, "price": 220 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771663057/Untitled_design_2_rzyabk.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573594/juice_cup_1_qxskdx.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573593/juice_cup_2_i4d7ov.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.045,
            "plasticUse": 0,
            "plasticAvoided": 34,
            "paraliUsed": 38
        },
        "details": {
            "description": {
                "heading": "Eco Disposable Juice Glass",
                "primaryContent": "The versatile cup for juices, smoothies, cold drinks, and more. Our 250ml cup is made from rice straw and rice husk, built to handle both hot and cold beverages with ease. Whether you're serving fresh orange juice, iced coffee, lassi, or hot soup, this cup stays strong without leaking or breaking down.",
                "secondaryContent": "Perfect for parties, picnics, juice bars, or anytime you need a reliable, eco-friendly cup. Sturdy enough for everyday use, kind enough for the planet. Made from agricultural waste, so every cup you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for juice bars, cafes, parties, events, and everyday use"
            ]
        },
        "faqs": [
            {
                "question": "Can it be used for cold drinks?",
                "answer": "Yes, it is perfect for juices, smoothies, and cold beverages."
            },
            {
                "question": "Is it suitable for takeaway use?",
                "answer": "Yes, it is strong enough for takeaway and event usage."
            }
        ],
        "stock": 100
    },

    {
        "productName": "Disposable Spoon",
        "productPrice": 15,
        "category": "Cutlery",
        "sizesAvailable": [
            { "size": 25, "price": 15 },
            { "size": 50, "price": 30 },
            { "size": 75, "price": 45 },
            { "size": 100, "price": 60 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573590/spoon_2_ewptju.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573591/spoon_1_tdbjux.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.026,
            "plasticUse": 0,
            "plasticAvoided": 12,
            "paraliUsed": 18
        },
        "details": {
            "description": {
                "heading": "Eco Disposable Spoon",
                "primaryContent": "The reliable spoon for every meal and every occasion. Our disposable spoon is made from rice straw and rice husk, designed to handle everything from hot soups and curries to cold desserts without bending or breaking. Strong enough for scooping biryani, sturdy enough for thick gravies—this spoon delivers from first bite to last.",
                "secondaryContent": "Perfect for weddings, food stalls, takeout, or parties where you need dependable utensils. Heat-resistant and break-proof, it won't snap mid-meal. Made from agricultural waste, so every spoon you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Strong and break-resistant",
                "100% natural, food-grade, and chemical-free",
                "Heat-resistant and safe for hot foods",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Smooth edges, comfortable grip",
                "Ideal for parties, catering, takeout, events, and everyday dining"
            ]
        },
        "faqs": [
            {
                "question": "Is it strong enough for solid foods?",
                "answer": "Yes, it is sturdy enough to handle rice, desserts, curries, and other solid foods without bending."
            },
            {
                "question": "Can it be used for hot food?",
                "answer": "Yes, it is heat-resistant and suitable for serving hot meals and desserts."
            }
        ],
        "stock": 100
    },
    {
        "productName": "Disposable Fork",
        "productPrice": 15,
        "category": "Cutlery",
        "sizesAvailable": [
            { "size": 25, "price": 15 },
            { "size": 50, "price": 30 },
            { "size": 75, "price": 45 },
            { "size": 100, "price": 60 }
        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573604/fork_1_x0updq.webp",
            "https://res.cloudinary.com/dzev968zk/image/upload/v1770573602/fork_2_rjvw7g.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.026,
            "plasticUse": 0,
            "plasticAvoided": 12,
            "paraliUsed": 18
        },
        "details": {
            "description": {
                "heading": "Eco Disposable Forks ",
                "primaryContent": "The dependable fork for hassle-free dining. Our disposable fork is made from rice straw and rice husk, built to pierce, scoop, and hold without bending or snapping. Whether you're serving pasta, salads, grilled meats, or cake, this fork handles it all with strength and stability.",
                "secondaryContent": "Perfect for outdoor events, catering, food trucks, or home parties where cleanup needs to be quick and guilt-free. Heat-resistant and durable, it won't break under pressure. Made from agricultural waste, so every fork you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Strong and break-resistant",
                "100% natural, food-grade, and chemical-free",
                "Heat-resistant and safe for hot foods",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Smooth edges, comfortable grip",
                "Ideal for parties, catering, takeout, events, and everyday dining"
            ]
        },
        "faqs": [
            {
                "question": "Is it strong enough to pierce and hold firm foods?",
                "answer": "Yes, it is designed to easily pierce and hold firm foods like cutlets, grilled vegetables, and pasta without bending."
            },
            {
                "question": "Is it suitable for parties and catering?",
                "answer": "Absolutely, it’s durable and reliable for events, takeaways, and everyday use."
            }
        ],
        "stock": 100
    },

    {
        "productName": "Combo Pack",
        "productPrice": 259,
        "category": "ComboPack",
        "sizesAvailable": [

        ],
        "images": [
            "https://res.cloudinary.com/dzev968zk/image/upload/v1771947108/WhatsApp_Image_2026-02-22_at_2.15.16_AM_wbhthr.webp"
        ],
        "sustainabilityMetrics": {
            "CO2Emission": 0.300,
            "plasticUse": 0,
            "plasticAvoided": 400,
            "paraliUsed": 600
        },
        "details": {
            "description": {
                "heading": "Eco Disposable set of tableware ",
                "primaryContent": "The convenient starter pack for eco-friendly dining. Our tableware combo pack is made from rice straw and rice husk, bringing together a few pieces of plates, bowls, cups, and cutlery in one handy package. Whether you're hosting a small gathering, trying out our products, or keeping essentials on hand for quick meals, this pack gives you variety without the bulk. Everything you need for a few complete place settings, ready to go.",
                "secondaryContent": "Perfect for small parties, picnics, office lunches, or anyone wanting to sample the full range before committing to larger orders. Every piece is sturdy, heat-resistant, and handles hot and cold foods without breaking down. Made from agricultural waste, so every combo pack you use helps reduce farm burning."
            },
            "keyFeatures": [
                "Variety pack—includes plates, bowls, cups, and cutlery",
                "Oil and water-resistant—no leaks, no mess",
                "100% natural, food-grade, and chemical-free",
                "Microwave, freezer, and oven safe",
                "Fully compostable—breaks down naturally in 60-90 days",
                "Sturdy and spillproof, won't get soggy",
                "Ideal for small gatherings, picnics, trying out the range, and everyday convenience"
            ]
        },
        "faqs": [
            {
                "question": "What items are included in the combo pack?",
                "answer": "The combo pack includes a selection of plates, cups, and cutlery designed for a complete meal setup."
            },
            {
                "question": "Is the combo pack suitable for large events?",
                "answer": "No, it is ideal for small parties, catering, office gatherings, and trying out our tableware."
            },
            {
                "question": "Are all items in the combo pack eco-friendly?",
                "answer": "Yes, every item in the combo pack is made from rice straw and rice husk."
            }
        ],
        "stock": 100
    }
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding products...');

        await Product.deleteMany();
        console.log('Deleted existing products.');

        await Product.insertMany(products);
        console.log(`Inserted ${products.length} products with actual data.`);

        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedProducts();
