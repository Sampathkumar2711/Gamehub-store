export const GAMING_PRODUCTS = [
  { id: 1,  name: 'Titan Pro Gaming Chair', category: 'chairs',    price: 24999, rating: 4.8, reviews: 312,  img: '🪑', desc: 'Ergonomic lumbar support, 4D armrests, recline 180°',        badge: 'Best Seller' },
  { id: 2,  name: 'Shadow X Chair',         category: 'chairs',    price: 18499, rating: 4.5, reviews: 187,  img: '🪑', desc: 'RGB underglow, memory foam seat, steel frame',             badge: null          },
  { id: 3,  name: 'SteelSound Pro 7.1',     category: 'headsets',  price: 8999,  rating: 4.9, reviews: 542,  img: '🎧', desc: '7.1 surround, 50mm drivers, noise-cancelling mic',         badge: 'Top Rated'   },
  { id: 4,  name: 'Ghost Ears Wireless',    category: 'headsets',  price: 12499, rating: 4.7, reviews: 298,  img: '🎧', desc: 'Bluetooth 5.3, 30hr battery, RGB earcups',                 badge: null          },
  { id: 5,  name: 'Phantom MK Ultra',       category: 'keyboards', price: 11299, rating: 4.8, reviews: 421,  img: '⌨️', desc: 'Cherry MX Red, per-key RGB, aluminum frame',               badge: 'New'         },
  { id: 6,  name: 'BladeType 60%',          category: 'keyboards', price: 6799,  rating: 4.6, reviews: 234,  img: '⌨️', desc: 'Compact 60%, hot-swap switches, PBT keycaps',              badge: null          },
  { id: 7,  name: 'Viper Ultra Elite',      category: 'mouse',     price: 5499,  rating: 4.9, reviews: 687,  img: '🖱️', desc: '25K DPI sensor, 90hr battery, 74g ultralight',             badge: 'Best Seller' },
  { id: 8,  name: 'DeathAdder V3',          category: 'mouse',     price: 4299,  rating: 4.7, reviews: 445,  img: '🖱️', desc: 'Focus Pro optical, 8 buttons, ergonomic design',           badge: null          },
  { id: 9,  name: 'Odyssey Neo 27"',        category: 'monitors',  price: 52999, rating: 4.9, reviews: 156,  img: '🖥️', desc: '4K 144Hz, Quantum Mini-LED, 1ms response',                 badge: 'Premium'     },
  { id: 10, name: 'XG279Q 165Hz',           category: 'monitors',  price: 34999, rating: 4.7, reviews: 203,  img: '🖥️', desc: '1440p 165Hz, IPS, G-Sync Compatible',                      badge: null          },
]

export const GAMING_CDS = [
  { id: 11, name: 'Cyberpunk 2078',         category: 'action',    price: 2999,  rating: 4.9, reviews: 1204, img: '🎮', desc: 'Open world RPG, Night City awaits your legend',            badge: 'Hot'   },
  { id: 12, name: 'Shadow Strike 5',        category: 'action',    price: 2499,  rating: 4.6, reviews: 876,  img: '🎮', desc: 'Tactical shooter, 60fps, ultra-realistic graphics',        badge: null    },
  { id: 13, name: 'Dark Protocol',          category: 'action',    price: 1999,  rating: 4.5, reviews: 543,  img: '🎮', desc: 'Stealth action, branching narrative, 40+ hours',           badge: null    },
  { id: 14, name: 'FIFA Arena 2026',        category: 'sports',    price: 3499,  rating: 4.7, reviews: 934,  img: '⚽', desc: 'Next-gen football, 700+ licensed teams, Career mode',      badge: 'New'   },
  { id: 15, name: 'NBA Hyperdrive',         category: 'sports',    price: 2999,  rating: 4.5, reviews: 612,  img: '🏀', desc: 'Street & pro basketball, MyCareer, online leagues',        badge: null    },
  { id: 16, name: 'Cricket World Cup 2026', category: 'sports',    price: 1999,  rating: 4.4, reviews: 389,  img: '🏏', desc: 'All formats, IPL teams, real commentary',                  badge: 'India' },
  { id: 17, name: 'Apex Drift X',           category: 'racing',    price: 2799,  rating: 4.8, reviews: 756,  img: '🏎️', desc: '200+ cars, Nürburgring, ray-traced reflections',            badge: 'Hot'   },
  { id: 18, name: 'Moto GP Unleashed',      category: 'racing',    price: 2299,  rating: 4.5, reviews: 443,  img: '🏍️', desc: 'Official MotoGP license, all 2025 riders & bikes',          badge: null    },
  { id: 19, name: 'Lost Horizon III',       category: 'adventure', price: 3299,  rating: 4.9, reviews: 1087, img: '🗺️', desc: 'Open world RPG, 100+ hours, mythical creatures',            badge: 'GOTY'  },
  { id: 20, name: 'Ocean Abyss',            category: 'adventure', price: 2499,  rating: 4.7, reviews: 678,  img: '🌊', desc: 'Deep-sea exploration, survival, stunning visuals',          badge: null    },
]

export const REVIEWS = [
  { name: 'Arjun Sharma', avatar: '👾', rating: 5, text: 'The Titan Pro Chair completely changed my gaming sessions. Zero back pain after 8-hour marathons!',   product: 'Titan Pro Gaming Chair' },
  { name: 'Priya K.',     avatar: '🎮', rating: 5, text: 'SteelSound headset is insane — can literally hear footsteps in different rooms. Game changer!',        product: 'SteelSound Pro 7.1'    },
  { name: 'Rahul Menon',  avatar: '🕹️', rating: 5, text: "Lost Horizon III is the best game I've played in years. GameHub delivered same day, incredible!",      product: 'Lost Horizon III'      },
  { name: 'Sneha Patel',  avatar: '💫', rating: 4, text: 'Viper mouse is insanely accurate. My aim improved overnight. Love the build quality too.',              product: 'Viper Ultra Elite'     },
  { name: 'Dev Rathore',  avatar: '🔥', rating: 5, text: 'Phantom keyboard with Cherry MX Reds is a dream to type and game on. Best purchase ever.',             product: 'Phantom MK Ultra'      },
  { name: 'Meera Nair',   avatar: '⚡', rating: 5, text: 'Odyssey Neo monitor is STUNNING. 4K gaming looks like real life. Worth every rupee!',                   product: 'Odyssey Neo 27"'       },
]

export const formatPrice = (p) => `₹${p.toLocaleString('en-IN')}`
