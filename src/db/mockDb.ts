import { Product, Enquiry, Blog, Notification, AuditLog } from '../types';

// Categories Specification for 50 Products
const CATEGORIES_SPEC = [
  {
    name: 'Kitchen Accessories',
    brand: 'ClayWare',
    skuPrefix: 'KT',
    imageUrls: [
      'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Airtight Cereal Dispenser Container', price: 120, moq: 40, mat: 'Food-grade BPA Free PP', dim: '15x10x24 cm', wt: '240g', pack: 'Master Carton (40 Units)', desc: 'Sleek airtight food cereal containers for organizing pantry dry items.' },
      { name: 'Stainless Steel Rotating Spice Carousel', price: 380, moq: 20, mat: '304 Stainless Steel', dim: '18x18x22 cm', wt: '850g', pack: 'Master Carton (12 Units)', desc: 'Revolving spice organizer carousel featuring 12 spice glass jars.' },
      { name: 'Collapsible Silicone Dish Drying Rack', price: 185, moq: 50, mat: 'Silicone & Eco ABS', dim: '36x31x12 cm', wt: '450g', pack: 'Master Carton (24 Units)', desc: 'Space saving collapsible dish drainer board for kitchen counters.' },
      { name: 'Multi-Blade Rotary Vegetable Chopper', price: 220, moq: 30, mat: 'ABS & Stainless Steel', dim: '12x12x16 cm', wt: '320g', pack: 'Master Carton (30 Units)', desc: 'Manual food slicer and dicer tool with 5 interchangeable blades.' },
      { name: 'Expandable Bamboo Cutlery Drawer Divider', price: 160, moq: 40, mat: 'Natural Moso Bamboo', dim: '45x30x5 cm', wt: '650g', pack: 'Master Carton (20 Units)', desc: 'Expandable cutlery drawer organizer trays for cabinets.' }
    ]
  },
  {
    name: 'Home & Living',
    brand: 'Lumio',
    skuPrefix: 'HL',
    imageUrls: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1519183071298-a2962feb14f4?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Nordic Adjustable LED Desktop Lamp', price: 620, moq: 20, mat: 'Anodized Aluminum & ABS', dim: '38x15x15 cm', wt: '420g', pack: 'Master Carton (20 Units)', desc: 'Sleek desk lamp featuring eye-care LED diffusion and touch slider.' },
      { name: 'Ultrasonic Cool Mist Air Humidifier', price: 298, moq: 25, mat: 'PP & ABS Plastic', dim: '18x12x12 cm', wt: '350g', pack: 'Master Carton (36 Units)', desc: 'Whisper-quiet air humidifier featuring ambient mood lighting.' },
      { name: 'Digital Smart Alarm LED Clock', price: 180, moq: 50, mat: 'Acoustic ABS & Wood', dim: '15x7x4 cm', wt: '180g', pack: 'Master Carton (50 Units)', desc: 'LED clock featuring temperature indicator and sound control sensor.' },
      { name: 'Geometric Ceramic Plant Flower Vase', price: 240, moq: 30, mat: 'Glazed Stoneware', dim: '20x10x10 cm', wt: '680g', pack: 'Master Carton (18 Units)', desc: 'Nordic decorative flower vase with matte finish.' },
      { name: 'Portable Electric Fabric Lint Remover', price: 195, moq: 40, mat: 'ABS & Stainless Steel Mesh', dim: '14x8x6 cm', wt: '210g', pack: 'Master Carton (40 Units)', desc: 'Rechargeable fabric shaver for woolens and garments.' }
    ]
  },
  {
    name: 'Storage & Organization',
    brand: 'SpaceLock',
    skuPrefix: 'SO',
    imageUrls: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Heavy-Duty Space Saver Vacuum Bags', price: 29, moq: 100, mat: 'PA + PE Plastic 80 Microns', dim: '80x60x0.1 cm', wt: '85g', pack: 'Master Carton (300 Units)', desc: 'Garments and bedsheets compression storage bag with hand pump.' },
      { name: 'Stackable Wardrobe Drawer Organizers', price: 180, moq: 30, mat: 'Heavy PP Plastic', dim: '43x33x18 cm', wt: '720g', pack: 'Master Carton (20 Units)', desc: 'Modular sliding drawer bins for closets.' },
      { name: 'Foldable Non-Woven Clothes Fabric Box', price: 95, moq: 80, mat: 'Three-Ply Fabric & Cardboard', dim: '40x30x25 cm', wt: '380g', pack: 'Master Carton (50 Units)', desc: 'Foldable wardrobe organizer container.' },
      { name: 'Under-Bed Dustproof Storage Case', price: 140, moq: 50, mat: 'Non-woven fabric & PVC window', dim: '100x50x15 cm', wt: '410g', pack: 'Master Carton (40 Units)', desc: 'Underbed clothing bag organizer.' },
      { name: 'Hanging Closet Shelves Hanging Organizer', price: 110, moq: 60, mat: 'Premium Polyester & Board', dim: '30x30x90 cm', wt: '550g', pack: 'Master Carton (30 Units)', desc: '3-shelf hanging closet shelf for organizers.' }
    ]
  },
  {
    name: 'Cleaning Products',
    brand: 'AeroMist',
    skuPrefix: 'CP',
    imageUrls: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1528740561666-bd247e66ad50?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1585421514738-ee346ed41c07?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Microfiber Floor Spin Mop Bucket', price: 540, moq: 20, mat: 'Polypropylene & Stainless Steel', dim: '46x26x25 cm', wt: '1850g', pack: 'Master Carton (6 Units)', desc: '360 degree spin mop bucket set with microfiber refills.' },
      { name: 'Electric Handheld Spin Cleaning Scrubber', price: 480, moq: 15, mat: 'Waterproof ABS', dim: '20x11x6 cm', wt: '430g', pack: 'Master Carton (20 Units)', desc: 'Rechargeable cordless power scrubber for bathroom tiles.' },
      { name: 'Multi-Purpose Squeegee Glass Scraper', price: 65, moq: 100, mat: 'Silicone blade & PP Handle', dim: '25x22x3 cm', wt: '95g', pack: 'Master Carton (100 Units)', desc: 'Streak-free window squeegee for mirrors and showers.' },
      { name: 'Adjustable Microfiber Reach Ceiling Duster', price: 90, moq: 50, mat: 'Microfiber & Stainless Pole', dim: '110x8x8 cm', wt: '190g', pack: 'Master Carton (50 Units)', desc: 'Extendable high-reach cobweb ceiling fan duster.' },
      { name: 'Self-Wringing Flat Squeeze Floor Mop', price: 320, moq: 25, mat: 'ABS & Heavy Microfiber', dim: '125x32x11 cm', wt: '920g', pack: 'Master Carton (12 Units)', desc: 'Self-wringing hands-free flat mop.' }
    ]
  },
  {
    name: 'Bathroom Accessories',
    brand: 'LuxBrush',
    skuPrefix: 'BA',
    imageUrls: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Wall Mount Toothbrush Sanitizer Rack', price: 290, moq: 30, mat: 'Airtight ABS Gasket', dim: '21x13x6 cm', wt: '380g', pack: 'Master Carton (30 Units)', desc: 'UV sterilizer toothbrush holder with paste dispenser.' },
      { name: 'Silicone Flexible Bristles Toilet Brush', price: 85, moq: 100, mat: 'TPR & PP Plastic', dim: '40x10x5 cm', wt: '120g', pack: 'Master Carton (100 Units)', desc: 'Flexible TPR toilet brush with quick dry base holder.' },
      { name: 'Automatic Infrared Liquid Soap Dispenser', price: 220, moq: 40, mat: 'Corrosion Free ABS', dim: '20x10x9 cm', wt: '290g', pack: 'Master Carton (40 Units)', desc: 'Touchless motion sensor soap dispenser.' },
      { name: 'Self-Draining Silicone Bar Soap Dish', price: 35, moq: 150, mat: 'High Elastic Silicone', dim: '11x8x2 cm', wt: '45g', pack: 'Master Carton (200 Units)', desc: 'Waterfall soap saver dish for bathtubs.' },
      { name: 'Ionic Filtration High Pressure Shower Head', price: 195, moq: 50, mat: 'Polycarbonate & Stainless Panel', dim: '25x8x8 cm', wt: '220g', pack: 'Master Carton (50 Units)', desc: 'Eco shower head with bioactive mineral stones.' }
    ]
  },
  {
    name: 'Plastic Utility',
    brand: 'SpaceLock',
    skuPrefix: 'PU',
    imageUrls: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1589362400019-c72500d236c0?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1522204538344-922f76ecc041?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Heavy-Duty Collapsible Storage Box Crate', price: 160, moq: 50, mat: 'Toughened PP Plastic', dim: '42x28x23 cm', wt: '850g', pack: 'Master Carton (20 Units)', desc: 'Foldable space saving organizer crate for toys and foods.' },
      { name: 'Premium Leakproof Plastic Spray Bottle', price: 45, moq: 120, mat: 'Food Safe PET', dim: '24x8x8 cm', wt: '60g', pack: 'Master Carton (120 Units)', desc: 'Aerosol mist spray bottle for gardening.' },
      { name: 'Multi-Tier Corner Plastic Spice Organizers', price: 190, moq: 30, mat: 'Reinforced PP Plastic', dim: '35x25x45 cm', wt: '550g', pack: 'Master Carton (24 Units)', desc: 'Triangular bathroom shelf shelving unit.' },
      { name: 'Compact Foldable Foot Step Stool', price: 130, moq: 60, mat: 'High Strength PP', dim: '29x22x22 cm', wt: '490g', pack: 'Master Carton (40 Units)', desc: 'Compact portable step stool with handle.' },
      { name: 'Divided Craft Accessories Organizer Box', price: 75, moq: 100, mat: 'Clear Acrylic Plastic', dim: '27x17x4 cm', wt: '160g', pack: 'Master Carton (80 Units)', desc: 'Grid plastic jewelry container with adjustable slots.' }
    ]
  },
  {
    name: 'Travel Accessories',
    brand: 'HydroSmart',
    skuPrefix: 'TA',
    imageUrls: [
      'https://images.unsplash.com/photo-1527853787696-f7be74f2e39a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Electronic Cable Digital Storage Pouch', price: 110, moq: 80, mat: 'Waterproof Jacquard Fabric', dim: '24x17x3 cm', wt: '110g', pack: 'Master Carton (100 Units)', desc: 'Double layer travel cord organizer for chargers.' },
      { name: 'Leakproof Silicone Travel Squeeze Bottles', price: 80, moq: 100, mat: 'BPA-free Food Silicone', dim: '12x5x4 cm', wt: '40g', pack: 'Master Carton (150 Sets)', desc: 'TSA carry-on travel toiletry containers set.' },
      { name: 'Ergonomic Memory Foam Neck Pillow', price: 190, moq: 40, mat: 'Velvet Cover & Memory Core', dim: '28x26x14 cm', wt: '290g', pack: 'Master Carton (30 Units)', desc: 'Supportive travel neck pillow with bag.' },
      { name: 'Digital Hanging Luggage Weight Scale', price: 140, moq: 50, mat: 'ABS & Stainless Hook', dim: '13x3x3 cm', wt: '95g', pack: 'Master Carton (100 Units)', desc: 'Portable hanging luggage scale with LCD screen.' },
      { name: 'Waterproof Travel Packing Cubes Set', price: 280, moq: 30, mat: 'Nylon Mesh Fabric', dim: '40x30x10 cm', wt: '320g', pack: 'Master Carton (40 Sets)', desc: '6-piece suitcase storage packing cubes.' }
    ]
  },
  {
    name: 'Office Essentials',
    brand: 'Lumio',
    skuPrefix: 'OE',
    imageUrls: [
      'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Ergonomic Coccyx Memory Foam Cushion', price: 340, moq: 30, mat: 'Memory Foam & Mesh Cover', dim: '45x35x7 cm', wt: '550g', pack: 'Master Carton (20 Units)', desc: 'Supportive seat cushion for desk chairs.' },
      { name: 'Premium Felt Desk Pad Blotter Mat', price: 140, moq: 50, mat: 'Eco felt wool mix', dim: '80x40x0.3 cm', wt: '220g', pack: 'Master Carton (50 Units)', desc: 'Large office desk mat for mouse and keyboard.' },
      { name: 'Adjustable Aluminum Laptop Stand Holder', price: 290, moq: 20, mat: 'Anodized Aluminum Alloy', dim: '26x6x2 cm', wt: '260g', pack: 'Master Carton (40 Units)', desc: 'Portable collapsible laptop elevator riser.' },
      { name: 'Wooden Pen Pencil Pot Cup Organizer', price: 95, moq: 80, mat: 'Natural Beech Wood', dim: '10x8x8 cm', wt: '120g', pack: 'Master Carton (100 Units)', desc: 'Desktop stationary cup for brushes and pens.' },
      { name: 'USB Desktop Mini Quiet Cooling Fan', price: 180, moq: 40, mat: 'Impact Resistant ABS', dim: '15x15x6 Cms', wt: '240g', pack: 'Master Carton (48 Units)', desc: 'Adjustable mini table fan with quiet motor.' }
    ]
  },
  {
    name: 'Festival & Gift Items',
    brand: 'ClayWare',
    skuPrefix: 'FG',
    imageUrls: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1482862549707-f63cb32c5fc9?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Decorative LED Fairy String Lights', price: 45, moq: 150, mat: 'Flexible Copper Wire & LED', dim: '1000cm length', wt: '45g', pack: 'Master Carton (200 Units)', desc: 'Waterproof string fairy lights for Diwali and parties.' },
      { name: 'Premium Soy Wax Scented Glass Candles', price: 75, moq: 100, mat: 'Natural Soy Wax & Glass Cup', dim: '7x6x6 cm', wt: '150g', pack: 'Master Carton (80 Units)', desc: 'Aromatic therapeutic scented candles in jar.' },
      { name: 'Handcrafted Wooden Drink Coasters Set', price: 90, moq: 80, mat: 'Solid Walnut Wood', dim: '10x10x0.8 cm', wt: '180g (6pcs)', pack: 'Master Carton (100 Sets)', desc: 'Set of 6 wooden coasters with matching box.' },
      { name: 'Electric Aroma Incense Burner Diffuser', price: 160, moq: 50, mat: 'Ceramic & Copper Heating Element', dim: '12x12x15 cm', wt: '380g', pack: 'Master Carton (30 Units)', desc: 'Bakhoor electric heating burner for home fragrance.' },
      { name: 'Traditional Brass Diya Oil Lamp', price: 110, moq: 60, mat: 'Pure Polished Brass', dim: '8x8x5 cm', wt: '150g', pack: 'Master Carton (80 Units)', desc: 'Handcrafted brass diya for rituals and festivals.' }
    ]
  },
  {
    name: 'Household Essentials',
    brand: 'AeroMist',
    skuPrefix: 'HE',
    imageUrls: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1592080081530-58d8a152430b?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1589362400019-c72500d236c0?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1618506557292-ec1862b3c506?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600'
    ],
    items: [
      { name: 'Double-Walled Smart Vacuum Flask', price: 195, moq: 50, mat: '304 Grade Stainless Steel', dim: '22.5x6.5 cm', wt: '280g', pack: 'Master Carton (100 Units)', desc: 'Vacuum insulated flask with LED temperature cap.' },
      { name: 'Reusable Silicone Food Storage Bags', price: 55, moq: 120, mat: 'Platinum Food Grade Silicone', dim: '22x18x2 cm', wt: '120g', pack: 'Master Carton (200 Units)', desc: 'Leakproof ziploc bags for food storage.' },
      { name: 'Gel Tape Anti-Slip Washable Roll', price: 40, moq: 150, mat: 'PU Gel Nano Acrylic', dim: '300x3x0.2 cm', wt: '140g', pack: 'Master Carton (150 Rolls)', desc: 'Washable heavy double sided nano adhesive tape.' },
      { name: 'Electric Rechargeable Water Bottle Dispenser', price: 140, moq: 60, mat: 'BPA-free ABS & Food Grade Tube', dim: '13x7x7 Cms', wt: '220g', pack: 'Master Carton (60 Units)', desc: 'USB automatic smart drinking water pump.' },
      { name: 'Portable Digital Kitchen Hanging Scale', price: 120, moq: 80, mat: 'Acoustic ABS Shell', dim: '18x12x3 cm', wt: '190g', pack: 'Master Carton (80 Units)', desc: 'Precise scale for weight verification.' }
    ]
  }
];

// 1. Programmatically Generate 50 Products
const generateProducts = (): Product[] => {
  const result: Product[] = [];
  CATEGORIES_SPEC.forEach((catSpec, catIdx) => {
    catSpec.items.forEach((item, itemIdx) => {
      const prodId = `prod-${catIdx * 5 + itemIdx + 1}`;
      const sku = `BI-${catSpec.skuPrefix}-${101 + itemIdx}`;
      const basePrice = item.price;
      const moq = item.moq;

      // Tiered Sourcing Rates
      const priceTiers = [
        { minQty: moq, price: Math.round(basePrice * 1.3) },
        { minQty: moq * 4, price: Math.round(basePrice * 1.1) },
        { minQty: moq * 20, price: basePrice }
      ];

      result.push({
        id: prodId,
        name: item.name,
        description: `${item.desc} Designed specifically for high-frequency resale, online e-commerce listings, and corporate gift distribution networks across India. Built with top-grade materials.`,
        category: catSpec.name,
        sku: sku,
        priceTiers: priceTiers,
        image: catSpec.imageUrls[itemIdx % catSpec.imageUrls.length],
        images: catSpec.imageUrls,
        moq: moq,
        stock: 5000 + Math.floor(Math.random() * 8000),
        specifications: {
          'Material': item.mat,
          'Dimensions': item.dim,
          'Net Weight': item.wt,
          'Packaging Standard': item.pack,
          'Country of Origin': 'India',
          'Availability': 'Immediate Bulk Stock',
          'Dispatch Time': 'Within 24 Hours',
          'GST Status': '18% GST invoice applicable'
        },
        brand: catSpec.brand,
        material: item.mat.split(' ')[0],
        rating: parseFloat((4.5 + Math.random() * 0.49).toFixed(1)),
        dimensions: item.dim,
        weight: item.wt,
        packagingDetails: `${item.pack}, Gross Weight: 22kg, Carton Box Wrap`,
        featured: (catIdx + itemIdx) % 3 === 0,
        trending: (catIdx * itemIdx) % 2 === 0
      });
    });
  });
  return result;
};

const DEFAULT_PRODUCTS = generateProducts();

// 2. Programmatically Generate 15 Blogs
const BLOG_TITLES = [
  'How to Choose a Reliable B2B Wholesale Supplier in India',
  'The Benefits of Bulk Purchasing for Small Retailers',
  'Growing an Amazon Reseller Business: Sourcing Tips',
  'Wholesale Trends in India Q3/Q4 2026',
  'Inventory Management Tips for High-Volume E-commerce',
  'How to Claim GST Input Tax Credit on Sourced Goods',
  'FBA Prep Checklist: Barcoding and Carton Guidelines',
  'Maximizing Retail Margins: Sourcing Direct from Indore Hub',
  'Trending Home & Kitchen Products for Festivities 2026',
  'Why Low MOQs are Essential for E-commerce A/B Testing',
  'Understanding Volumetric Weight in B2B Cargo Shipping',
  'Building a Private Label Brand with Wholesaled Commodities',
  'Transitioning from Retail Arbitrage to Enterprise Wholesale',
  'Indore: The Strategic Logistics Gateway of Central India',
  'Navigating Bulk Sourcing Logistics for Flipkart Sellers'
];

const generateBlogs = (): Blog[] => {
  const result: Blog[] = [];
  const categories = ['Amazon Selling', 'Product Sourcing', 'Logistics & Cargo', 'Accounting & GST', 'Retail Strategy'];
  
  BLOG_TITLES.forEach((title, idx) => {
    const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const category = categories[idx % categories.length];
    
    result.push({
      id: `blog-${idx + 1}`,
      title: title,
      slug: slug,
      summary: `Discover key strategies for e-commerce and retail success. Sourcing commodities at direct wholesale rates remains the backbone of Indian retail growth.`,
      content: `
# ${title}

In the competitive Indian e-commerce and wholesale ecosystem, sourcing is the single most critical factor that determines profitability. While retail arbitrage is a quick way to get started, building a sustainable brand requires wholesale sourcing from trusted partners.

## 1. Navigating Wholesale Sourcing
Establishing direct channels with suppliers based out of central transit gateways (like **Indore, Madhya Pradesh**) cuts shipping timelines, avoids middleman commissions, and increases gross margins on daily kitchenware, organizing boxes, and electronic accessories.

## 2. Low MOQ Advantages
A low MOQ (Minimum Order Quantity) is highly desirable when launching products. At **Bindal International**, we support low MOQs of 20-50 units so you can test market demand before committing capital to massive 1,000+ unit consignments.

## 3. Full GST Invoicing
AMATEUR sellers often source goods without official invoices to save on tax. However, to list on marketplaces like Flipkart or Amazon, you **must have tax invoices** in the name of your registered business with your GSTIN.
* Input Tax Credit (ITC) allows you to claim back 18% GST.
* Proper invoices protect your seller account from copyright complaints or audits by Amazon/Flipkart compliance.

## 4. Packing and Transit Optimization
Choosing stackable items (like Foldable Storage Boxes) and checking master carton weights beforehand avoids cubic-weight cargo surcharges from BlueDart or Safexpress freight.
      `,
      category: category,
      author: 'Amit Bindal, Founder',
      readTime: `${4 + (idx % 3)} min read`,
      date: `July ${10 + idx}, 2026`,
      image: `https://images.unsplash.com/photo-${1586528116311 + idx * 100}-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600`,
      metaTitle: `${title} | Sourcing Blog | Bindal International`,
      metaDescription: `Read our comprehensive guide: ${title}. Learn best practices on B2B wholesale, e-commerce reselling, GST billing, and logistics.`,
      keywords: ['Wholesale Sourcing', 'GST Billing', 'FBA Sourcing', 'Indore Hub', 'Flipkart Reselling']
    });
  });
  return result;
};

const DEFAULT_BLOGS = generateBlogs();

// 3. Programmatically Generate 25 Enquiries
const generateEnquiries = (): Enquiry[] => {
  const result: Enquiry[] = [];
  const cities = ['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Kolkata', 'Indore', 'Pune', 'Noida', 'Ahmedabad', 'Jaipur', 'Bhopal', 'Nagpur', 'Hyderabad', 'Surat', 'Lucknow', 'Kanpur', 'Patna', 'Indore', 'Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Indore', 'Pune', 'Mumbai'];
  const states = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Madhya Pradesh', 'Maharashtra', 'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Madhya Pradesh', 'Maharashtra', 'Telangana', 'Gujarat', 'Uttar Pradesh', 'Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Madhya Pradesh', 'Maharashtra', 'Maharashtra'];
  const buyers = ['Vikas Sharma', 'Priya Patel', 'Rohan Gupta', 'Sneha Iyer', 'Manish Agrawal', 'Karan Johar', 'Neha Verma', 'Amit Khandelwal', 'Deepak Joshi', 'Suresh Rathore', 'Pooja Mishra', 'Rajesh Shah', 'Vikas Chawla', 'Anita Deshmukh', 'Vikram Rathod', 'Sanjay Dutt', 'Divya Teja', 'Sandeep Reddy', 'Ananya Roy', 'Rahul Bose', 'Gaurav Sen', 'Preeti Nair', 'Kunal Kapoor', 'Shweta Tiwari', 'Mohit Suri'];
  const companies = ['Vedic Traders', 'Apex E-commerce', 'Kraft Sourcing', 'Hind Distributors', 'Balaji Retailers', 'Om Sourcing Co.', 'India E-tailers', 'Indore Bulk Hub', 'Mumbai Retail Store', 'Noida FBA Prep', 'Jaipur Gift Emporium', 'Bhopal General Store', 'Pune Tech Solutions', 'Reddy Logistics', 'Ananya Enterprises', 'Rahul Sourcing Solutions', 'Gaurav Traders', 'Nair Enterprises', 'Kapoor & Sons Retail', 'Tiwari Wholesalers', 'Suri Sourcing Desk', 'Vedic Sourcing', 'Apex Distributors', 'Kraft Sourcing Depot', 'Hind Retailers'];

  for (let i = 0; i < 25; i++) {
    const p1 = DEFAULT_PRODUCTS[i % DEFAULT_PRODUCTS.length];
    const p2 = DEFAULT_PRODUCTS[(i + 5) % DEFAULT_PRODUCTS.length];

    result.push({
      id: `ENQ-739${20 + i}`,
      customerName: buyers[i],
      companyName: companies[i],
      gstin: `23${companies[i].substring(0, 5).toUpperCase()}1111A1Z${i % 10}`,
      email: `${buyers[i].toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      phone: `+91 9${Math.floor(100000000 + Math.random() * 900000000)}`,
      items: [
        {
          productId: p1.id,
          name: p1.name,
          sku: p1.sku,
          qty: p1.moq * 5,
          price: p1.priceTiers[2].price,
          image: p1.image
        },
        {
          productId: p2.id,
          name: p2.name,
          sku: p2.sku,
          qty: p2.moq * 2,
          price: p2.priceTiers[1].price,
          image: p2.image
        }
      ],
      requirements: `Require custom barcoding and pallet shipment to our warehouse. Immediate delivery.`,
      timeline: i % 2 === 0 ? 'Immediate Delivery (24-48h)' : 'Within 2 Weeks',
      shippingCity: cities[i],
      shippingState: states[i],
      status: i % 3 === 0 ? 'shipped' : i % 3 === 1 ? 'processing' : 'pending',
      createdAt: new Date(Date.now() - i * 4 * 60 * 60 * 1000).toISOString()
    });
  }
  return result;
};

const DEFAULT_ENQUIRIES = generateEnquiries();

// 4. Testimonials (12 Testimonials)
export const TESTIMONIALS_DATA = [
  { name: 'Vikas Shah', company: 'Apex E-commerce (Mumbai)', role: 'Amazon Platinum Seller', content: 'Sourcing from Bindal International solved our supply chain issues. The low MOQs let us test 10 new kitchen products, and their GST invoices are clean and accepted by Amazon compliance.' },
  { name: 'Priya Patel', company: 'Kraft Products (Bengaluru)', role: 'Flipkart Reseller', content: 'Their dispatch times are phenomenal. We placed a bulk quote for smart vacuum flasks, received approval, and the truck arrived in Bengaluru within 48 hours. Strongly recommend.' },
  { name: 'Rohan Gupta', company: 'Balaji Retail (Indore)', role: 'Local Wholesaler', content: 'Being based in Indore, we inspect their warehouse directly. The Godown 6 logistics team runs a tight ship. Packing is premium, preventing transit breakage completely.' },
  { name: 'Sneha Iyer', company: 'Iyer Giftings (Chennai)', role: 'Corporate Gift Supplier', content: 'We ordered 1500 units of scented candles and brass diyas. Sourcing rates were competitive, and every candle was packed in clean retail boxes.' },
  { name: 'Manish Agrawal', company: 'Hind Distributors (Delhi)', role: 'General Store Wholesaler', content: 'Bindal International is our primary sourcing partner for plastic utilities. Their custom catalog sheets match shipping container details exactly.' },
  { name: 'Anita Deshmukh', company: 'Deshmukh Supermarket (Pune)', role: 'SME Retailer', content: 'Finding a B2B supplier with low MOQs and direct transport dispatch was tough until we found Bindal. Their Indore desk resolves queries in hours.' },
  { name: 'Ajay Reddy', company: 'Reddy Enterprises (Hyderabad)', role: 'E-commerce Seller', content: 'FBA prep is fully compliant. We do not have to repackage anything. Direct shipment to Amazon warehouse is very smooth.' },
  { name: 'Pooja Sen', company: 'Sen Boutique (Kolkata)', role: 'Boutique Owner', content: 'Excellent quality inspections. We have sourced beauty tools and travel pouches. Return rates are under 0.5%.' },
  { name: 'Rajesh Shah', company: 'Shah General Stores (Ahmedabad)', role: 'Retailer', content: 'Central India logistics route is very convenient. Transport via Safexpress arrives in Ahmedabad within 2 days.' },
  { name: 'Neha Varma', company: 'Varma Giftings (Jaipur)', role: 'Wholesale Buyer', content: 'Their festival catalog has high-margin items. The brass oil diya lamps sold out before Diwali.' },
  { name: 'Sanjay Dutt', company: 'Dutt Retailers (Bhopal)', role: 'Local Shop Owner', content: 'Local MP sourcing is ideal. We save on long cargo transport fees. Clean 18% GST invoice generated instantly.' },
  { name: 'Gaurav Bose', company: 'Bose Trading (Nagpur)', role: 'Regional Wholesaler', content: 'We buy master cartons of microfiber spin mops. Sourcing price drops on high volumes allow us to compete with local manufacturers.' }
];

// Seed Notifications
const DEFAULT_NOTIFICATIONS: Notification[] = [
  {
    id: 'nt-1',
    title: 'New Bulk Sourcing RFQ',
    message: 'Om Sourcing Co. submitted an enquiry for 800 items.',
    type: 'enquiry',
    read: false,
    createdAt: new Date().toISOString()
  }
];

// Seed Audit Logs
const DEFAULT_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    action: 'Database Seeded',
    user: 'System',
    timestamp: new Date().toISOString(),
    details: 'Pre-populated 50 products, 15 blogs, and 25 customer inquiries.'
  }
];

// Init LocalStorage Database (Forces Reseed if data is less than 50 products)
export const initDb = (force = false) => {
  const currentProds = localStorage.getItem('bi_products');
  const needsReseed = !currentProds || JSON.parse(currentProds).length < 48; // Force reseed if not full 50 products database
  
  if (force || !localStorage.getItem('bi_db_initialized') || needsReseed) {
    localStorage.setItem('bi_products', JSON.stringify(DEFAULT_PRODUCTS));
    localStorage.setItem('bi_blogs', JSON.stringify(DEFAULT_BLOGS));
    localStorage.setItem('bi_enquiries', JSON.stringify(DEFAULT_ENQUIRIES));
    localStorage.setItem('bi_notifications', JSON.stringify(DEFAULT_NOTIFICATIONS));
    localStorage.setItem('bi_audit_logs', JSON.stringify(DEFAULT_AUDIT_LOGS));
    localStorage.setItem('bi_settings', JSON.stringify({
      companyName: 'Bindal International',
      seoTitle: "India's Trusted B2B Wholesale Partner | Bindal International",
      seoDescription: 'Premium bulk supplier of kitchenware, organizers, daily utilities, and electronics for Amazon & Flipkart sellers across India.',
      moqEnabled: true,
      maintenanceMode: false,
      version: '2.0.0'
    }));
    localStorage.setItem('bi_db_initialized', 'true');
  }
};

// Database Get/Set wrappers
export const getFromDb = <T>(key: string, defaultValue: T): T => {
  initDb();
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const saveToDb = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Interface exports
export const mockDb = {
  // Products
  getProducts: (): Product[] => getFromDb<Product[]>('bi_products', []),
  saveProduct: (product: Product): void => {
    const products = mockDb.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
      mockDb.addAuditLog('Product Updated', `Modified product SKU ${product.sku} (${product.name})`);
    } else {
      products.push(product);
      mockDb.addAuditLog('Product Added', `Created new product SKU ${product.sku} (${product.name})`);
    }
    saveToDb('bi_products', products);
  },
  deleteProduct: (id: string): void => {
    const products = mockDb.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index >= 0) {
      const p = products[index];
      mockDb.addAuditLog('Product Deleted', `Removed product SKU ${p.sku} (${p.name})`);
      products.splice(index, 1);
      saveToDb('bi_products', products);
    }
  },

  // Enquiries
  getEnquiries: (): Enquiry[] => getFromDb<Enquiry[]>('bi_enquiries', []),
  saveEnquiry: (enquiry: Enquiry): void => {
    const enquiries = mockDb.getEnquiries();
    enquiries.unshift(enquiry);
    saveToDb('bi_enquiries', enquiries);

    // Add notification
    mockDb.addNotification(
      'New Bulk Enquiry',
      `Enquiry ${enquiry.id} from ${enquiry.companyName} (${enquiry.shippingCity}).`,
      'enquiry'
    );
    mockDb.addAuditLog('Enquiry Submitted', `Received bulk enquiry ${enquiry.id} worth ${enquiry.items.length} lines.`);
  },
  updateEnquiryStatus: (id: string, status: Enquiry['status']): void => {
    const enquiries = mockDb.getEnquiries();
    const index = enquiries.findIndex(e => e.id === id);
    if (index >= 0) {
      enquiries[index].status = status;
      saveToDb('bi_enquiries', enquiries);
      mockDb.addAuditLog('Enquiry Status Updated', `Updated RFQ ${id} status to ${status}`);
    }
  },

  // Blogs
  getBlogs: (): Blog[] => getFromDb<Blog[]>('bi_blogs', []),
  saveBlog: (blog: Blog): void => {
    const blogs = mockDb.getBlogs();
    const index = blogs.findIndex(b => b.id === blog.id);
    if (index >= 0) {
      blogs[index] = blog;
      mockDb.addAuditLog('Blog Post Updated', `Modified blog article: "${blog.title}"`);
    } else {
      blogs.push(blog);
      mockDb.addAuditLog('Blog Post Added', `Published blog article: "${blog.title}"`);
    }
    saveToDb('bi_blogs', blogs);
  },
  deleteBlog: (id: string): void => {
    const blogs = mockDb.getBlogs();
    const index = blogs.findIndex(b => b.id === id);
    if (index >= 0) {
      mockDb.addAuditLog('Blog Post Deleted', `Deleted blog article: "${blogs[index].title}"`);
      blogs.splice(index, 1);
      saveToDb('bi_blogs', blogs);
    }
  },

  // Notifications
  getNotifications: (): Notification[] => getFromDb<Notification[]>('bi_notifications', []),
  addNotification: (title: string, message: string, type: Notification['type']): void => {
    const notifications = mockDb.getNotifications();
    notifications.unshift({
      id: `nt-${Date.now()}`,
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toISOString()
    });
    saveToDb('bi_notifications', notifications.slice(0, 50)); // Cap at 50 notifications
  },
  markNotificationRead: (id: string): void => {
    const notifications = mockDb.getNotifications();
    const index = notifications.findIndex(n => n.id === id);
    if (index >= 0) {
      notifications[index].read = true;
      saveToDb('bi_notifications', notifications);
    }
  },
  clearAllNotifications: (): void => {
    saveToDb('bi_notifications', []);
  },

  // Audit Logs
  getAuditLogs: (): AuditLog[] => getFromDb<AuditLog[]>('bi_audit_logs', []),
  addAuditLog: (action: string, details: string, user = 'Admin'): void => {
    const logs = mockDb.getAuditLogs();
    logs.unshift({
      id: `log-${Date.now()}`,
      action,
      user,
      timestamp: new Date().toISOString(),
      details
    });
    saveToDb('bi_audit_logs', logs.slice(0, 100)); // Cap at 100 entries
  },

  // Settings
  getSettings: () => getFromDb('bi_settings', {
    companyName: 'Bindal International',
    seoTitle: "India's Trusted B2B Wholesale Partner | Bindal International",
    seoDescription: 'Premium bulk supplier of kitchenware, organizers, daily utilities, and electronics for Amazon & Flipkart sellers across India.',
    moqEnabled: true,
    maintenanceMode: false,
    version: '2.0.0'
  }),
  saveSettings: (settings: any): void => {
    saveToDb('bi_settings', settings);
    mockDb.addAuditLog('Settings Changed', 'Modified enterprise portal metadata and settings.');
  },

  // Import/Export Database State
  backupDb: (): string => {
    const dbState = {
      bi_products: localStorage.getItem('bi_products'),
      bi_blogs: localStorage.getItem('bi_blogs'),
      bi_enquiries: localStorage.getItem('bi_enquiries'),
      bi_notifications: localStorage.getItem('bi_notifications'),
      bi_audit_logs: localStorage.getItem('bi_audit_logs'),
      bi_settings: localStorage.getItem('bi_settings'),
      bi_db_initialized: localStorage.getItem('bi_db_initialized')
    };
    return JSON.stringify(dbState);
  },
  restoreDb: (jsonState: string): boolean => {
    try {
      const state = JSON.parse(jsonState);
      if (state.bi_db_initialized) {
        Object.entries(state).forEach(([key, val]) => {
          if (val) localStorage.setItem(key, val as string);
        });
        mockDb.addAuditLog('Database Restored', 'Re-imported complete database backup JSON.');
        return true;
      }
      return false;
    } catch (e) {
      console.error('Failed to parse database restore script', e);
      return false;
    }
  }
};
