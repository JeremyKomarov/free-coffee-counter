import {
  Coffee,
  Compass,
  Crown,
  Flame,
  Gem,
  Gift,
  Heart,
  MapPinned,
  Palette,
  Sparkles,
  Store,
  Zap,
} from "lucide-react";

// Each rule unlocks when stats[metric] >= target (see utils/stats.js).
export const ACHIEVEMENT_RULES = [
  { key: "first_sip", title: "First Sip", description: "Log your first cup.", icon: Coffee, metric: "totalCups", target: 1 },
  { key: "regular", title: "Regular", description: "Buy 10 cups.", icon: Sparkles, metric: "totalCups", target: 10 },
  { key: "caffeine_club", title: "Caffeine Club", description: "Buy 50 cups.", icon: Flame, metric: "totalCups", target: 50 },
  { key: "bean_royalty", title: "Bean Royalty", description: "Buy 100 cups.", icon: Crown, metric: "totalCups", target: 100 },
  { key: "first_free", title: "Freebie!", description: "Claim your first free coffee.", icon: Gift, metric: "freeCups", target: 1 },
  { key: "free_spirit", title: "Free Spirit", description: "Claim 5 free coffees.", icon: Gem, metric: "freeCups", target: 5 },
  { key: "explorer", title: "Explorer", description: "Add 3 coffee shops.", icon: Store, metric: "shopCount", target: 3 },
  { key: "cafe_hopper", title: "Café Hopper", description: "Add 10 coffee shops.", icon: MapPinned, metric: "shopCount", target: 10 },
  { key: "cartographer", title: "Cartographer", description: "Pin 3 shops on the map.", icon: Compass, metric: "pinnedShops", target: 3 },
  { key: "taste_tester", title: "Taste Tester", description: "Try 5 kinds of coffee.", icon: Palette, metric: "coffeeTypes", target: 5 },
  { key: "triple_shot", title: "Triple Shot Day", description: "Buy 3 cups in one day.", icon: Zap, metric: "maxCupsInDay", target: 3 },
  { key: "loyal", title: "Loyal Regular", description: "Buy 20 cups at one shop.", icon: Heart, metric: "maxCupsAtShop", target: 20 },
];

export function getEarnedRules(stats) {
  return ACHIEVEMENT_RULES.filter((rule) => (stats[rule.metric] ?? 0) >= rule.target);
}
