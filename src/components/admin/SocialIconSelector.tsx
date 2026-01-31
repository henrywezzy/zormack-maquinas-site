import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Instagram, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Twitter,
  MessageCircle,
  Send,
  AtSign,
  Globe,
  Link2,
  Music2,
  Video,
  Camera,
  Rss,
  Share2,
  Hash,
  Phone,
  Mail,
  MapPin,
  type LucideIcon
} from 'lucide-react';

// Social media icons with labels
const SOCIAL_ICONS: { name: string; icon: LucideIcon; label: string }[] = [
  { name: 'Instagram', icon: Instagram, label: 'Instagram' },
  { name: 'Facebook', icon: Facebook, label: 'Facebook' },
  { name: 'Linkedin', icon: Linkedin, label: 'LinkedIn' },
  { name: 'Youtube', icon: Youtube, label: 'YouTube' },
  { name: 'Twitter', icon: Twitter, label: 'Twitter / X' },
  { name: 'MessageCircle', icon: MessageCircle, label: 'WhatsApp' },
  { name: 'Send', icon: Send, label: 'Telegram' },
  { name: 'AtSign', icon: AtSign, label: 'Threads' },
  { name: 'Music2', icon: Music2, label: 'TikTok' },
  { name: 'Video', icon: Video, label: 'Vimeo' },
  { name: 'Camera', icon: Camera, label: 'Pinterest' },
  { name: 'Rss', icon: Rss, label: 'RSS Feed' },
  { name: 'Share2', icon: Share2, label: 'Compartilhar' },
  { name: 'Hash', icon: Hash, label: 'Hashtag' },
  { name: 'Globe', icon: Globe, label: 'Website' },
  { name: 'Link2', icon: Link2, label: 'Link' },
  { name: 'Phone', icon: Phone, label: 'Telefone' },
  { name: 'Mail', icon: Mail, label: 'Email' },
  { name: 'MapPin', icon: MapPin, label: 'Localização' },
];

// Map for getting icon component from name
export const SOCIAL_ICON_MAP: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Twitter,
  MessageCircle,
  Send,
  AtSign,
  Globe,
  Link2,
  Music2,
  Video,
  Camera,
  Rss,
  Share2,
  Hash,
  Phone,
  Mail,
  MapPin,
};

interface SocialIconSelectorProps {
  value?: string | null;
  onChange: (iconName: string) => void;
}

const SocialIconSelector = ({ value, onChange }: SocialIconSelectorProps) => {
  const [open, setOpen] = useState(false);

  const selectedIcon = SOCIAL_ICONS.find(i => i.name === value);
  const SelectedIconComponent = selectedIcon?.icon || Globe;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-start gap-3 h-12"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-muted rounded">
            <SelectedIconComponent className="h-5 w-5" />
          </div>
          <span className="text-sm">{selectedIcon?.label || 'Selecionar ícone'}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="start">
        <ScrollArea className="h-64">
          <div className="p-2 space-y-1">
            {SOCIAL_ICONS.map((item) => {
              const Icon = item.icon;
              const isSelected = value === item.name;
              
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    onChange(item.name);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                    isSelected 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-accent'
                  }`}
                >
                  <div className={`flex items-center justify-center w-8 h-8 rounded ${
                    isSelected ? 'bg-primary-foreground/20' : 'bg-muted'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default SocialIconSelector;
