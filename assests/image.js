// Product data
        const products = [
            {
                id: 1,
                name: "Midnight Rose",
                price: 89.99,
                image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "A captivating blend of dark roses, patchouli, and amber. Mysterious and alluring.",
                category: "women",
                notes: ["Top: Bergamot, Black Currant", "Middle: Rose, Jasmine", "Base: Patchouli, Amber, Musk"]
            },
            {
                id: 2,
                name: "Ocean Breeze",
                price: 79.99,
                image: "https://images.unsplash.com/photo-1590738900917-89ebb6ed97f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "Fresh aquatic notes with hints of sea salt and driftwood. Crisp and refreshing.",
                category: "unisex",
                notes: ["Top: Sea Salt, Bergamot", "Middle: Ocean Breeze, Jasmine", "Base: Driftwood, Musk"]
            },
            {
                id: 3,
                name: "Sandalwood Noir",
                price: 95.99,
                image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
                description: "Rich sandalwood blended with leather and tobacco. Sophisticated and masculine.",
                category: "men",
                notes: ["Top: Bergamot, Cardamom", "Middle: Sandalwood, Cedar", "Base: Leather, Tobacco, Amber"]
            },
            {
                id: 4,
                name: "Velvet Orchid",
                price: 92.99,
                image: "https://images.unsplash.com/photo-1615634260167-046d6b66e4d0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "Luxurious orchid and vanilla with a hint of cognac. Opulent and sensual.",
                category: "women",
                notes: ["Top: Bergamot, Mandarin", "Middle: Orchid, Jasmine", "Base: Vanilla, Cognac, Sandalwood"]
            },
            {
                id: 5,
                name: "Citrus Splash",
                price: 75.99,
                image: "https://images.unsplash.com/photo-1595425877381-1e13a46affab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "Zesty lemon and grapefruit with a green tea base. Energizing and vibrant.",
                category: "unisex",
                notes: ["Top: Lemon, Grapefruit", "Middle: Green Tea, Mint", "Base: Musk, Amber"]
            },
            {
                id: 6,
                name: "Tobacco Vanille",
                price: 99.99,
                image: "https://images.unsplash.com/photo-1613029226237-0c0b6c7edee5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "Warm tobacco leaf with creamy vanilla and cocoa. Rich and comforting.",
                category: "men",
                notes: ["Top: Tobacco Leaf, Spices", "Middle: Vanilla, Tonka Bean", "Base: Cocoa, Woody Notes"]
            },
            {
                id: 7,
                name: "Jasmine Dreams",
                price: 85.99,
                image: "https://images.unsplash.com/photo-1590736969955-1d0c82c8bdae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "Delicate jasmine and gardenia with a touch of honey. Romantic and feminine.",
                category: "women",
                notes: ["Top: Jasmine, Gardenia", "Middle: Honeysuckle, Lily", "Base: Honey, Musk, Sandalwood"]
            },
            {
                id: 8,
                name: "Oud Wood",
                price: 120.99,
                image: "https://images.unsplash.com/photo-1619225519699-4f75b8d97562?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                description: "Rare oud wood with rose and saffron. Exotic and luxurious.",
                category: "unisex",
                notes: ["Top: Oud Wood, Saffron", "Middle: Rose, Amber", "Base: Sandalwood, Patchouli"]
            }
        ];