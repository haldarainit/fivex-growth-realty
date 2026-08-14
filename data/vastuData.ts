// Rule set powering the Vastu Calculator.
// Each zone lists the directions classical Vastu Shastra treats as ideal,
// acceptable, or inauspicious, along with a practical remedy.

export type Direction =
  | 'north'
  | 'north-east'
  | 'east'
  | 'south-east'
  | 'south'
  | 'south-west'
  | 'west'
  | 'north-west'
  | 'center';

export interface DirectionOption {
  id: Direction;
  label: string;
  short: string;
}

export const directions: DirectionOption[] = [
  { id: 'north', label: 'North', short: 'N' },
  { id: 'north-east', label: 'North-East', short: 'NE' },
  { id: 'east', label: 'East', short: 'E' },
  { id: 'south-east', label: 'South-East', short: 'SE' },
  { id: 'south', label: 'South', short: 'S' },
  { id: 'south-west', label: 'South-West', short: 'SW' },
  { id: 'west', label: 'West', short: 'W' },
  { id: 'north-west', label: 'North-West', short: 'NW' },
  { id: 'center', label: 'Center (Brahmasthan)', short: 'C' },
];

export interface VastuZone {
  id: string;
  label: string;
  icon: string;
  /** Relative importance when computing the overall score. */
  weight: number;
  ideal: Direction[];
  acceptable: Direction[];
  /** Shown when the selected direction is ideal. */
  idealNote: string;
  /** Shown when the selection is acceptable or inauspicious. */
  remedy: string;
  /** Zones the user may legitimately not have. */
  optional?: boolean;
  /** Offer "Center (Brahmasthan)" as a choice — only meaningful for some zones. */
  allowCenter?: boolean;
}

export const vastuZones: VastuZone[] = [
  {
    id: 'entrance',
    label: 'Main Entrance',
    icon: 'door_front',
    weight: 18,
    ideal: ['north', 'north-east', 'east'],
    acceptable: ['west', 'north-west'],
    idealNote:
      'The entrance draws in the morning sun and is considered the strongest source of positive energy for the home.',
    remedy:
      'Keep the entrance brightly lit and clutter-free, fix a brass Swastik or Ganesha above the frame, and place a threshold (marble strip) with a dark doormat. Avoid shoe racks directly outside the door.',
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    icon: 'countertops',
    weight: 14,
    ideal: ['south-east'],
    acceptable: ['north-west'],
    idealNote:
      'South-East is the zone of Agni (fire), making it the classical seat of the kitchen.',
    remedy:
      'Shift the gas stove to the South-East corner of the existing kitchen and cook facing East. Keep the sink and stove apart, and use warm red or orange tones on the South-East wall.',
  },
  {
    id: 'master-bedroom',
    label: 'Master Bedroom',
    icon: 'bed',
    weight: 13,
    ideal: ['south-west'],
    acceptable: ['south', 'west'],
    idealNote:
      'South-West carries the heaviest earth energy and grants stability to the head of the family.',
    remedy:
      'Place the bed so your head points South or West while sleeping, keep a heavy wardrobe along the South-West wall, and avoid mirrors facing the bed.',
  },
  {
    id: 'pooja',
    label: 'Pooja Room / Mandir',
    icon: 'self_improvement',
    weight: 10,
    optional: true,
    ideal: ['north-east'],
    acceptable: ['east', 'north'],
    idealNote:
      'The North-East (Ishaan) corner is the most sacred zone and ideal for worship.',
    remedy:
      'Move the mandir to the North-East corner of any room, keep idols facing West or South so you pray facing East or North, and never place it in a bedroom, under a staircase, or against a bathroom wall.',
  },
  {
    id: 'toilet',
    label: 'Toilet / Bathroom',
    icon: 'bathroom',
    weight: 10,
    allowCenter: true,
    ideal: ['north-west', 'west'],
    acceptable: ['south'],
    idealNote:
      'North-West and West safely carry away waste energy without disturbing the sacred zones.',
    remedy:
      'Keep the toilet door shut at all times, place a bowl of sea salt inside and replace it monthly, keep an exhaust running, and add a Vastu copper pyramid on the affected wall.',
  },
  {
    id: 'living',
    label: 'Living / Drawing Room',
    icon: 'weekend',
    weight: 8,
    ideal: ['north', 'north-east', 'east'],
    acceptable: ['north-west', 'west'],
    idealNote:
      'A North or East living room stays naturally lit and welcomes guests into positive energy.',
    remedy:
      'Seat the head of the family facing North or East, keep heavy furniture along the South and West walls, and leave the centre of the room open.',
  },
  {
    id: 'water-source',
    label: 'Underground Water Tank / Borewell',
    icon: 'water_drop',
    weight: 8,
    optional: true,
    allowCenter: true,
    ideal: ['north-east', 'north', 'east'],
    acceptable: ['center'],
    idealNote:
      'Water in the North-East amplifies prosperity and health for the household.',
    remedy:
      'If relocation is not possible, keep the tank sealed and clean, and place a small water feature or blue element in the North-East to compensate.',
  },
  {
    id: 'overhead-tank',
    label: 'Overhead Water Tank',
    icon: 'water_full',
    weight: 6,
    optional: true,
    ideal: ['south-west', 'west'],
    acceptable: ['south'],
    idealNote:
      'Weight in the South-West at height adds stability without blocking the North-East.',
    remedy:
      'Avoid a heavy tank over the North-East. If it already sits there, keep it as small and low as possible and balance it with extra weight in the South-West.',
  },
  {
    id: 'staircase',
    label: 'Staircase',
    icon: 'stairs',
    weight: 7,
    optional: true,
    allowCenter: true,
    ideal: ['south', 'south-west', 'west'],
    acceptable: ['south-east', 'north-west'],
    idealNote:
      'A South or West staircase keeps the heavy structure away from the sacred North-East.',
    remedy:
      'Ensure the staircase turns clockwise, keep the area under it free of a pooja room, kitchen or bedroom, and light the space well.',
  },
  {
    id: 'cash-locker',
    label: 'Cash Locker / Safe',
    icon: 'lock',
    weight: 6,
    optional: true,
    ideal: ['south-west'],
    acceptable: ['south', 'west'],
    idealNote:
      'A South-West locker opening towards the North invites steady wealth accumulation.',
    remedy:
      'Position the safe against the South-West wall so its door opens towards the North, and keep a Kuber yantra inside.',
  },
];

export type VastuStatus = 'ideal' | 'acceptable' | 'avoid';

export const statusMeta: Record<
  VastuStatus,
  { label: string; icon: string; text: string; bg: string; border: string }
> = {
  ideal: {
    label: 'Ideal',
    icon: 'check_circle',
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  acceptable: {
    label: 'Acceptable',
    icon: 'info',
    text: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  avoid: {
    label: 'Needs Remedy',
    icon: 'error',
    text: 'text-red-700',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
};

export const scoreVerdict = (
  score: number
): { title: string; blurb: string; tone: string } => {
  if (score >= 85)
    return {
      title: 'Excellent Vastu',
      blurb:
        'Your home aligns closely with classical Vastu principles. Maintain what you have and address the few minor notes below.',
      tone: 'text-emerald-600',
    };
  if (score >= 70)
    return {
      title: 'Good Vastu',
      blurb:
        'Most zones are well placed. A handful of simple, non-structural remedies will lift this further.',
      tone: 'text-emerald-600',
    };
  if (score >= 50)
    return {
      title: 'Average Vastu',
      blurb:
        'Several zones sit in inauspicious directions. The remedies below are worth applying before you finalise the purchase.',
      tone: 'text-amber-600',
    };
  return {
    title: 'Needs Attention',
    blurb:
      'Key zones conflict with Vastu principles. We recommend a detailed on-site consultation before proceeding.',
    tone: 'text-red-600',
  };
};
