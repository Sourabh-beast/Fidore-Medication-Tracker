// Habit definitions with icons and categories
export const HABITS = [
    {
        id: 'anti-dandruff',
        name: 'Anti Dandruff Shampoo',
        shortName: 'Anti Dandruff',
        icon: 'Droplets',
        category: 'haircare',
        color: 'from-sky-400 to-sky-600',
        frequency: 'daily'
    },
    {
        id: 'anti-hardwater',
        name: 'Anti Hard Water Shampoo',
        shortName: 'Anti Hard Water',
        icon: 'Droplet',
        category: 'haircare',
        color: 'from-cyan-400 to-cyan-600',
        frequency: 'daily'
    },
    {
        id: 'biotin-morning',
        name: 'Biotin Tablets',
        shortName: 'Biotin',
        subLabel: 'Morning',
        icon: 'Pill',
        category: 'supplement',
        color: 'from-amber-400 to-orange-500',
        frequency: 'twice-daily',
        linkedTo: 'biotin-evening'
    },
    {
        id: 'biotin-evening',
        name: 'Biotin Tablets',
        shortName: 'Biotin',
        subLabel: 'Evening',
        icon: 'Pill',
        category: 'supplement',
        color: 'from-amber-400 to-orange-500',
        frequency: 'twice-daily',
        linkedTo: 'biotin-morning'
    },
    {
        id: 'gut-heal',
        name: 'Gut Heal Tablets',
        shortName: 'Gut Heal',
        icon: 'Heart',
        category: 'supplement',
        color: 'from-rose-400 to-pink-500',
        frequency: 'daily'
    },
    {
        id: 'hair-serum',
        name: 'Hair Serum',
        shortName: 'Hair Serum',
        icon: 'Sparkles',
        category: 'haircare',
        color: 'from-violet-400 to-purple-500',
        frequency: 'daily'
    },
    {
        id: 'derma-roller',
        name: 'Derma Roller',
        shortName: 'Derma Roller',
        icon: 'Waypoints',
        category: 'skincare',
        color: 'from-emerald-400 to-teal-500',
        frequency: 'special',
        special: true
    }
];

// Initialize empty habit data for a day
export const getEmptyHabitData = () => {
    return HABITS.reduce((acc, habit) => {
        acc[habit.id] = false;
        return acc;
    }, {});
};

// Get habit by ID
export const getHabitById = (id) => HABITS.find(h => h.id === id);

// Category labels and icons
export const CATEGORIES = {
    haircare: { label: 'Hair Care', icon: 'Scissors' },
    supplement: { label: 'Supplements', icon: 'Pill' },
    skincare: { label: 'Skin Care', icon: 'Sparkle' }
};

// Calculate completion percentage for a day
export const getCompletionPercentage = (habitData) => {
    if (!habitData) return 0;
    const total = HABITS.length;
    const completed = Object.values(habitData).filter(Boolean).length;
    return Math.round((completed / total) * 100);
};
