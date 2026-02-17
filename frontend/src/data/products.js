import neonController from '../assets/neon-controller.png'
import voidPants from '../assets/void-pants.png'
import neuralCap from '../assets/neural-cap.png'
import cyberJacket from '../assets/cyber-jacket.png'
import orbitOrange from '../assets/orbit-orange.png'
import gammaGrapes from '../assets/gamma-grapes.png'

export const PRODUCTS = {
    clothing: [
        {
            id: 'c1',
            name: 'Future Tee',
            price: 2999,
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop',
            description: 'Aerogel-infused fabric for maximum breathability.',
            subCategory: 't-shirt'
        },
        {
            id: 'c3',
            name: 'Void Pants',
            price: 4999,
            image: voidPants,
            description: 'Vantablack absorption fabric, practically invisible.',
            subCategory: 'pants'
        },
        {
            id: 'c5',
            name: 'Holo-Hoodie',
            price: 3500,
            image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1780&auto=format&fit=crop',
            description: 'Projects privacy distortion field around face.',
            subCategory: 't-shirt'
        },
        {
            id: 'c7',
            name: 'Smart Scarf',
            price: 1999,
            image: 'https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=1780&auto=format&fit=crop',
            description: 'Adapts temperature to ambient conditions.',
            subCategory: 'mens-accessories'
        },
        {
            id: 'c8',
            name: 'Exo-Gloves',
            price: 2499,
            image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=1780&auto=format&fit=crop',
            description: 'Enhanced grip strength and tactical feedback.',
            subCategory: 'mens-accessories'
        },
        {
            id: 'c10',
            name: 'Neural Cap',
            price: 3200,
            image: neuralCap,
            description: 'Connects to your playlist via bone conduction.',
            subCategory: 'womens-accessories'
        },
        {
            id: 'c11',
            name: 'Chroma Belt',
            price: 1500,
            image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1780&auto=format&fit=crop',
            description: 'Changes color based on your mood.',
            subCategory: 'mens-accessories'
        },
        {
            id: 'c12',
            name: 'Neon Shirt',
            price: 3999,
            image: 'https://images.unsplash.com/photo-1604695573706-53170668f6a6?q=80&w=2574&auto=format&fit=crop',
            description: 'Formal wear with programmable light strips.',
            subCategory: 'shirt'
        },
        {
            id: 'c2',
            name: 'Cyber Jacket',
            price: 8999,
            image: cyberJacket,
            description: 'Waterproof neon-lined bomber with heating elements.',
            subCategory: 'jackets'
        },
        {
            id: 'c9',
            name: 'Stealth Parka',
            price: 7999,
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1780&auto=format&fit=crop',
            description: 'Thermal masking technology built-in.',
            subCategory: 'jackets'
        },
        {
            id: 'j3',
            name: 'Plasma Trench',
            price: 11000,
            image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=2574&auto=format&fit=crop',
            description: 'Deflects light rain and laser pointers.',
            subCategory: 'jackets'
        },
        {
            id: 'c4',
            name: 'Gravity Boots',
            price: 12999,
            image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2574&auto=format&fit=crop',
            description: 'Magnetic locking soles for zero-g environments.',
            subCategory: 'shoes'
        },
        {
            id: 'c6',
            name: 'Kinetic Sneakers',
            price: 6499,
            image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1780&auto=format&fit=crop',
            description: 'Charges your devices as you walk.',
            subCategory: 'shoes'
        },
        {
            id: 's3',
            name: 'Hover Slides',
            price: 4999,
            image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=2546&auto=format&fit=crop',
            description: 'Levitating comfort for indoor use.',
            subCategory: 'shoes'
        }
    ],
    veg: [
        {
            id: 'v1',
            name: 'Organic Sphere',
            price: 499,
            image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=2070&auto=format&fit=crop',
            description: 'Perfectly round nutrition, lab-grown to perfection.',
            subCategory: 'fruits'
        },
        {
            id: 'v2',
            name: 'Neon Carrots',
            price: 299,
            image: 'https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?q=80&w=2527&auto=format&fit=crop',
            description: 'Glow in the dark vitamin A enhanced roots.',
            subCategory: 'vegetables'
        },
        {
            id: 'v3',
            name: 'Crystal Kale',
            price: 399,
            image: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?q=80&w=2574&auto=format&fit=crop',
            description: 'Crunchy silica structure for texture lovers.',
            subCategory: 'vegetables'
        },
        {
            id: 'v4',
            name: 'Quantum Tomato',
            price: 599,
            image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=1780&auto=format&fit=crop',
            description: 'Exists in a superposition of ripe and unripe.',
            subCategory: 'vegetables'
        },
        {
            id: 'v5',
            name: 'Void Eggplant',
            price: 450,
            image: 'https://images.unsplash.com/photo-1615485925694-a031e6639529?q=80&w=1780&auto=format&fit=crop',
            description: 'Absorbs flavor from surrounding dishes.',
            subCategory: 'vegetables'
        },
        {
            id: 'v6',
            name: 'Hyper-Spinach',
            price: 350,
            image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=1780&auto=format&fit=crop',
            description: 'Contains 500% daily iron in one leaf.',
            subCategory: 'vegetables'
        },
        {
            id: 'v7',
            name: 'Sonic Peppers',
            price: 280,
            image: 'https://images.unsplash.com/photo-1563565375-f3fdf5efa269?q=80&w=1780&auto=format&fit=crop',
            description: 'Vibrates on your tongue for extra heat.',
            subCategory: 'vegetables'
        },
        {
            id: 'v8',
            name: 'Lunar Mushrooms',
            price: 600,
            image: 'https://images.unsplash.com/photo-1504472478235-9bc48ba4d60f?q=80&w=1780&auto=format&fit=crop',
            description: 'Harvested from low-gravity greenhouses.',
            subCategory: 'vegetables'
        },
        {
            id: 'v9',
            name: 'Star Corn',
            price: 220,
            image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=1780&auto=format&fit=crop',
            description: 'Kernels that sparkle like distant stars.',
            subCategory: 'vegetables'
        },
        {
            id: 'v10',
            name: 'Zero-G Broccoli',
            price: 420,
            image: 'https://images.unsplash.com/photo-1583064313642-a760a08e687f?q=80&w=1780&auto=format&fit=crop',
            description: 'Floating florets with enhanced density.',
            subCategory: 'vegetables'
        },
        {
            id: 'v11',
            name: 'Prism Potato',
            price: 330,
            image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=1780&auto=format&fit=crop',
            description: 'Refracts light into rainbows when sliced.',
            subCategory: 'vegetables'
        },
        {
            id: 'v12',
            name: 'Nebula Apple',
            price: 450,
            image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?q=80&w=1780&auto=format&fit=crop',
            description: 'Tastes like the color purple.',
            subCategory: 'fruits'
        },
        {
            id: 'v13',
            name: 'Orbit Orange',
            price: 380,
            image: orbitOrange,
            description: 'Peel reveals a mini galaxy inside.',
            subCategory: 'fruits'
        },
        {
            id: 'v14',
            name: 'Gamma Grapes',
            price: 520,
            image: gammaGrapes,
            description: 'Bursts of energy in every bite.',
            subCategory: 'fruits'
        }
    ],
    electronics: [
        {
            id: 'e1',
            name: 'Glass Phone',
            price: 89999,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1780&auto=format&fit=crop',
            description: 'Transparent interface with holographic overlay.'
        },
        {
            id: 'e2',
            name: 'Neural Link',
            price: 149999,
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop',
            description: 'Direct brain interface for seamless control.'
        },
        {
            id: 'e3',
            name: 'Drone Cam',
            price: 24999,
            image: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=2670&auto=format&fit=crop',
            description: 'Follow-me AI camera with 8K recording.'
        },
        {
            id: 'e4',
            name: 'Quantum Tablet',
            price: 65999,
            image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1780&auto=format&fit=crop',
            description: 'Infinite storage powered by quantum states.'
        },
        {
            id: 'e5',
            name: 'Wrist AI',
            price: 12999,
            image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=1780&auto=format&fit=crop',
            description: 'Personal assistant on your wrist.'
        },
        {
            id: 'e6',
            name: 'Immersive Earbuds',
            price: 15999,
            image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1780&auto=format&fit=crop',
            description: 'Soundscapes that replace reality.'
        },
        {
            id: 'e7',
            name: 'Holo-Projector',
            price: 45000,
            image: 'https://images.unsplash.com/photo-1535303311164-664fc9ec6532?q=80&w=1780&auto=format&fit=crop',
            description: 'Cinema quality projection from a tiny cube.'
        },
        {
            id: 'e8',
            name: 'Levitating Speaker',
            price: 22000,
            image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1780&auto=format&fit=crop',
            description: 'Anti-gravity audio for 360 sound.'
        },
        {
            id: 'e9',
            name: 'Smart Lens',
            price: 199999,
            image: 'https://images.unsplash.com/photo-1589149098258-3e9102cd63d3?q=80&w=1780&auto=format&fit=crop',
            description: 'AR contact lenses with HUD.'
        },
        {
            id: 'e10',
            name: 'Nano-Bot Kit',
            price: 75000,
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1780&auto=format&fit=crop',
            description: 'Programmable microscopic helpers.'
        },
        {
            id: 'e11',
            name: 'Cyber Deck',
            price: 120000,
            image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=1780&auto=format&fit=crop',
            description: 'Retro-future portable workstation.'
        }
    ],
    gaming: [
        {
            id: 'g1',
            name: 'Neon Controller',
            price: 5499,
            image: neonController,
            description: 'Zero latency input with neon feedback.'
        },
        {
            id: 'g2',
            name: 'VR Visor',
            price: 29999,
            image: 'https://images.unsplash.com/photo-1622979135228-d33867963d88?q=80&w=2670&auto=format&fit=crop',
            description: '8K per eye resolution for total immersion.'
        },
        {
            id: 'g3',
            name: 'Haptic Vest',
            price: 15499,
            image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2678&auto=format&fit=crop',
            description: 'Feel every hit, explosion, and whisper.'
        },
        {
            id: 'g4',
            name: 'Pro Stream Mic',
            price: 8999,
            image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1780&auto=format&fit=crop',
            description: 'Studio quality voice capture isolate noise.'
        },
        {
            id: 'g5',
            name: 'Ergo-Chair X',
            price: 45000,
            image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=1780&auto=format&fit=crop',
            description: 'Levitating magnetic chair for zero fatigue.'
        },
        {
            id: 'g6',
            name: 'RGB Keyboard',
            price: 7999,
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a27e?q=80&w=1780&auto=format&fit=crop',
            description: 'Mechanical switches with infinite color loop.'
        },
        {
            id: 'g7',
            name: 'Ultra-Wide Monitor',
            price: 89000,
            image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1780&auto=format&fit=crop',
            description: '360hz refresh rate curved glass.'
        },
        {
            id: 'g8',
            name: 'Battle Mouse',
            price: 4500,
            image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1780&auto=format&fit=crop',
            description: 'Lightweight honeycomb shell structure.'
        },
        {
            id: 'g9',
            name: 'Console X-9',
            price: 56999,
            image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?q=80&w=1780&auto=format&fit=crop',
            description: 'Next-gen processing power in a sleek box.'
        },
        {
            id: 'g10',
            name: 'Wireless Headset',
            price: 11000,
            image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?q=80&w=1780&auto=format&fit=crop',
            description: 'Lossless audio transmission with 40hr battery.'
        },
        {
            id: 'g11',
            name: 'Arcade Stick',
            price: 13500,
            image: 'https://images.unsplash.com/photo-1555613430-c8de41e84852?q=80&w=1780&auto=format&fit=crop',
            description: 'Retro feel with modern precision components.'
        }
    ]
}
