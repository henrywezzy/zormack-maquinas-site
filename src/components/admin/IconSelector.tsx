import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { icons, Package } from 'lucide-react';

// Expanded list of icons for industrial/manufacturing context
const AVAILABLE_ICONS = [
  // Industrial & Manufacturing
  'Package', 'Factory', 'Cog', 'Settings', 'Wrench', 'Hammer', 'CircleDot',
  'Drill', 'Anvil', 'Construction', 'Combine', 'Tractor',
  // Wood & Nature
  'TreeDeciduous', 'Trees', 'TreePine', 'Axe', 'Logs', 'Leaf', 'Flower', 'Sprout',
  'Apple', 'Cherry', 'Grape', 'Wheat', 'Shrub', 'Palmtree',
  // Energy & Electrical
  'Antenna', 'Radio', 'Zap', 'Lightbulb', 'Plug', 'Power', 'Battery', 'BatteryCharging',
  'Cable', 'CircuitBoard', 'Cpu', 'Signal', 'Wifi', 'Bluetooth', 'Satellite',
  // Measurements & Analysis
  'Gauge', 'Activity', 'BarChart3', 'TrendingUp', 'Target', 'Crosshair',
  'Ruler', 'Scale', 'Thermometer', 'Timer', 'Hourglass', 'Clock',
  // Logistics & Transport
  'Box', 'Boxes', 'Container', 'Truck', 'Ship', 'Plane', 'Train', 'Car',
  'Forklift', 'Package2', 'PackageOpen', 'PackageCheck', 'Warehouse',
  // Tools & Equipment
  'Scissors', 'HardHat', 'Shield', 'Shovel', 'Pickaxe', 'Pipette', 'Brush',
  'Eraser', 'PenTool', 'Pencil', 'Magnet', 'FlaskConical', 'Microscope',
  // Technology
  'Binary', 'Database', 'Server', 'Network', 'HardDrive', 'Monitor', 'Laptop',
  'Smartphone', 'Tablet', 'Printer', 'ScanLine', 'QrCode', 'Barcode',
  // Shapes & Layout
  'Layers', 'LayoutGrid', 'Grid3X3', 'Square', 'Circle', 'Triangle', 'Pentagon',
  'Hexagon', 'Octagon', 'Diamond', 'Heart', 'Asterisk',
  // Awards & Quality
  'Star', 'Award', 'Medal', 'Trophy', 'Crown', 'Gem', 'Sparkles', 'Verified',
  'ThumbsUp', 'BadgeCheck', 'CheckCircle', 'CheckSquare', 'ShieldCheck',
  // Elements & Environment
  'Flame', 'Droplet', 'Wind', 'Sun', 'Moon', 'Cloud', 'CloudRain', 'Snowflake',
  'Mountain', 'Waves', 'Sunrise', 'Sunset', 'Globe', 'Earth',
  // Buildings & Places
  'Building', 'Building2', 'Home', 'Store', 'Hotel', 'School', 'Hospital',
  'Church', 'Landmark', 'Castle', 'Fence', 'Gate',
  // Navigation & Location
  'Compass', 'Map', 'MapPin', 'Navigation', 'Route', 'Signpost', 'Flag',
  'Milestone', 'CircleDashed', 'LocateFixed', 'Radar',
  // Vision & Search
  'Eye', 'Search', 'Scan', 'Focus', 'Maximize', 'Minimize', 'ZoomIn', 'ZoomOut',
  // Time & Calendar
  'Calendar', 'AlarmClock', 'Watch', 'History', 'TimerReset', 'CalendarDays',
  // Documents & Lists
  'ListChecks', 'ClipboardCheck', 'FileCheck', 'FileText', 'Files', 'Folder',
  'FolderOpen', 'Archive', 'BookOpen', 'Bookmark', 'Paperclip',
  // Communication
  'Mail', 'Phone', 'MessageSquare', 'Send', 'Share', 'Link', 'Rss',
  // Arrows & Movement
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUpDown', 'RefreshCw',
  'RotateCw', 'Move', 'MoveHorizontal', 'MoveVertical', 'Shuffle',
  // Users & People
  'User', 'Users', 'UserCheck', 'UserPlus', 'Contact', 'BadgeHelp', 'Handshake',
  // Finance & Commerce
  'DollarSign', 'Euro', 'CreditCard', 'Wallet', 'Receipt', 'ShoppingCart', 'Tags',
  // Health & Safety
  'HeartPulse', 'Stethoscope', 'Syringe', 'Pill', 'Cross', 'AlertTriangle', 'ShieldAlert',
  // Misc
  'Infinity', 'Hash', 'AtSign', 'Percent', 'Calculator', 'Binary', 'Code',
  'Terminal', 'Command', 'Keyboard', 'Mouse', 'Gamepad2', 'Music', 'Volume2',
] as const;

interface IconSelectorProps {
  value?: string;
  onChange: (iconName: string) => void;
}

const IconSelector = ({ value = 'Package', onChange }: IconSelectorProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredIcons = AVAILABLE_ICONS.filter(name =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  const SelectedIcon = icons[value as keyof typeof icons] || Package;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-start gap-3 h-12"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-muted rounded">
            <SelectedIcon className="h-5 w-5" />
          </div>
          <span className="text-sm">{value || 'Selecionar ícone'}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="start">
        <div className="p-3 border-b">
          <Input
            placeholder="Buscar ícone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9"
          />
        </div>
        <ScrollArea className="h-64">
          <div className="grid grid-cols-6 gap-1 p-2">
            {filteredIcons.map((iconName) => {
              const Icon = icons[iconName as keyof typeof icons];
              if (!Icon) return null;
              
              return (
                <button
                  key={iconName}
                  type="button"
                  onClick={() => {
                    onChange(iconName);
                    setOpen(false);
                    setSearch('');
                  }}
                  className={`flex items-center justify-center p-2 rounded hover:bg-accent transition-colors ${
                    value === iconName ? 'bg-primary text-primary-foreground' : ''
                  }`}
                  title={iconName}
                >
                  <Icon className="h-5 w-5" />
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default IconSelector;
