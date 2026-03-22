import { 
  Play, 
  Utensils, 
  Mountain, 
  BedDouble, 
  Fuel, 
  Users, 
  Compass, 
  Sparkles, 
  Flag 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { StopCategory } from '@/lib/types';

const categoryConfig: Record<StopCategory, { 
  icon: typeof Play; 
  label: string; 
  bgColor: string;
  textColor: string;
}> = {
  'journey-start': { 
    icon: Play, 
    label: 'Journey Start',
    bgColor: 'bg-primary',
    textColor: 'text-primary-foreground',
  },
  'food': { 
    icon: Utensils, 
    label: 'Food',
    bgColor: 'bg-accent',
    textColor: 'text-accent-foreground',
  },
  'viewpoint': { 
    icon: Mountain, 
    label: 'Viewpoint',
    bgColor: 'bg-blue-500',
    textColor: 'text-white',
  },
  'stay': { 
    icon: BedDouble, 
    label: 'Stay',
    bgColor: 'bg-amber-500',
    textColor: 'text-white',
  },
  'fuel': { 
    icon: Fuel, 
    label: 'Fuel',
    bgColor: 'bg-slate-500',
    textColor: 'text-white',
  },
  'people': { 
    icon: Users, 
    label: 'People',
    bgColor: 'bg-pink-500',
    textColor: 'text-white',
  },
  'activity': { 
    icon: Compass, 
    label: 'Activity',
    bgColor: 'bg-emerald-500',
    textColor: 'text-white',
  },
  'random': { 
    icon: Sparkles, 
    label: 'Random',
    bgColor: 'bg-violet-500',
    textColor: 'text-white',
  },
  'journey-end': { 
    icon: Flag, 
    label: 'Journey End',
    bgColor: 'bg-rose-500',
    textColor: 'text-white',
  },
};

interface CategoryBadgeProps {
  category: StopCategory;
  size?: 'sm' | 'md';
  className?: string;
}

export function CategoryBadge({ category, size = 'sm', className }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;
  
  return (
    <div className={cn(
      "inline-flex items-center gap-1 rounded-full",
      config.bgColor,
      config.textColor,
      size === 'sm' ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
      className
    )}>
      <Icon className={cn(size === 'sm' ? "w-3 h-3" : "w-4 h-4")} />
      <span className="font-medium">{config.label}</span>
    </div>
  );
}

interface CategorySelectorProps {
  selected: StopCategory | null;
  onSelect: (category: StopCategory) => void;
}

export function CategorySelector({ selected, onSelect }: CategorySelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
      {(Object.keys(categoryConfig) as StopCategory[]).map((category) => {
        const config = categoryConfig[category];
        const Icon = config.icon;
        const isSelected = selected === category;
        
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
              isSelected 
                ? `${config.bgColor} ${config.textColor}` 
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            <Icon className="w-4 h-4" />
            {config.label}
          </button>
        );
      })}
    </div>
  );
}
