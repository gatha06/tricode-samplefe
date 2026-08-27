export const POPULAR_LOCATIONS = [
  'Trivandrum',
  'Tinker Space, Kochi',
  'Kochi',
  'Thrissur',
  'Alappuzha',
  'Kollam',
  'Kozhikode',
  'Kottayam',
  'Palakkad',
  'Ernakulam',
];

export const MOCK_CARPOOLS_FIGMA = [
  {
    id: 'cp-1',
    fromTo: 'Trivandrum to Tinker Space, Kochi',
    from: 'Trivandrum',
    to: 'Tinker Space, Kochi',
    date: 'Tue, 25 Aug',
    name: 'Catherine',
    contact: '987654321',
    details: 'Need a ride from Kochi',
    type: 'need_ride',
  },
  {
    id: 'cp-2',
    fromTo: 'Trivandrum to Thrissur',
    from: 'Trivandrum',
    to: 'Thrissur',
    date: 'Tue, 25 Aug',
    name: 'Max',
    contact: '987654321',
    details: 'Have a car (upto 3 people can join)',
    type: 'have_car',
  },
  {
    id: 'cp-3',
    fromTo: 'Trivandrum to Alappuzha',
    from: 'Trivandrum',
    to: 'Alappuzha',
    date: 'Tue, 25 Aug',
    name: 'Annie',
    contact: '987654321',
    details: 'Need a ride',
    type: 'need_ride',
  },
  {
    id: 'cp-4',
    fromTo: 'Kollam to Kochi',
    from: 'Kollam',
    to: 'Kochi',
    date: 'Tue, 25 Aug',
    name: 'Ron',
    contact: '987654321',
    details: 'Have a bike (1 person can join)',
    type: 'have_bike',
  },
  {
    id: 'cp-5',
    fromTo: 'Alappuzha to Kochi',
    from: 'Alappuzha',
    to: 'Kochi',
    date: 'Tue, 25 Aug',
    name: 'Maddy',
    contact: '987654321',
    details: 'Have a car (2 seats available)',
    type: 'have_car',
  },
];

export const MOCK_ROUTE_RESULTS = [
  {
    id: 'res-1',
    hours: '3h',
    minutes: '56m',
    timeRange: '5:15 am(Wed) - 9:11 am',
    steps: ['train', 'bus', 'walk'],
    stops: 'Thiruvananthapuram - Kollam - Chengannur..',
    price: '₹240',
    title: 'Superfast Express + KSRTC Feeder',
    legs: [
      {
        mode: 'train',
        title: 'Train: 16346 Netravati Express',
        instruction: 'Platform 2 • Thiruvananthapuram Central to Ernakulam Town',
        time: '3h 15m',
        stops: ['Kollam Jn (6:10 am)', 'Chengannur (7:05 am)', 'Kottayam (7:50 am)', 'Ernakulam Town (8:35 am)']
      },
      {
        mode: 'bus',
        title: 'Bus: KSRTC Swift AC City Shuttle',
        instruction: 'Ernakulam North Bus Bay to Kalamassery Toll',
        time: '32m',
        stops: ['Edappally Toll', 'Kalamassery Premier Jn']
      },
      {
        mode: 'walk',
        title: 'Walk to Tinker Space',
        instruction: 'Walk 300m to Tinker Space Innovation Campus',
        time: '9m'
      }
    ]
  },
  {
    id: 'res-2',
    hours: '4h',
    minutes: '3m',
    timeRange: '5:15 am(Wed) - 9:17 am',
    steps: ['train', 'walk', 'bus'],
    stops: 'Thiruvananthapuram - Kollam - Chengannur..',
    price: '₹220',
    title: 'Jan Shatabdi Express + Direct Walk',
    legs: [
      {
        mode: 'train',
        title: 'Train: 12076 Jan Shatabdi Express',
        instruction: 'Platform 1 • Coach D2',
        time: '3h 25m',
        stops: ['Varkala (5:45 am)', 'Kollam Jn (6:15 am)', 'Chengannur (7:10 am)', 'Alappuzha (7:55 am)']
      },
      {
        mode: 'walk',
        title: 'Walk to Metro Link',
        instruction: 'Pedestrian Skywalk',
        time: '6m'
      },
      {
        mode: 'bus',
        title: 'Bus: Kochi Metro Electric Feeder',
        instruction: 'Feeder Bus #8 to Kalamassery Tech Zone',
        time: '32m'
      }
    ]
  },
  {
    id: 'res-3',
    hours: '4h',
    minutes: '43m',
    timeRange: '5:55 am(Wed) - 10:37 am',
    steps: ['train', 'bus', 'walk'],
    stops: 'Thiruvananthapuram - Kollam - Aluva - Kochi..',
    price: '₹280',
    title: 'Vande Bharat Express + Feeder',
    legs: [
      {
        mode: 'train',
        title: 'Train: 20634 Vande Bharat Express',
        instruction: 'Platform 1 • Executive AC Chair Car',
        time: '3h 30m',
        stops: ['Kollam (6:30 am)', 'Kottayam (7:45 am)', 'Ernakulam Town (8:50 am)']
      },
      {
        mode: 'bus',
        title: 'Bus: Local Swift Connect',
        instruction: 'To TinkerSpace Main Gate',
        time: '1h 05m'
      },
      {
        mode: 'walk',
        title: 'Walk to Campus Entrance',
        instruction: 'Final stretch 150m',
        time: '8m'
      }
    ]
  },
  {
    id: 'res-4',
    hours: '4h',
    minutes: '56m',
    timeRange: '5:26 am(Wed) - 10:21 am',
    steps: ['bus', 'train', 'walk'],
    stops: 'Thiruvananthapuram - Kottarakara - Aluva..',
    price: '₹195',
    title: 'KSRTC Fast Passenger + Local Train',
    legs: [
      {
        mode: 'bus',
        title: 'Bus: KSRTC Fast Passenger',
        instruction: 'Thampanoor Bus Stand Bay 3 to Kollam',
        time: '1h 20m'
      },
      {
        mode: 'train',
        title: 'Train: Venad Express (16302)',
        instruction: 'Kollam to Ernakulam',
        time: '3h 25m'
      },
      {
        mode: 'walk',
        title: 'Walk to Destination',
        instruction: 'Final leg to TinkerSpace',
        time: '11m'
      }
    ]
  },
  {
    id: 'res-5',
    hours: '5h',
    minutes: '0m',
    timeRange: '5:47 am(Wed) - 10:34 am',
    steps: ['bus', 'walk', 'bus'],
    stops: 'Thiruvananthapuram - Kollam - Alappuzha - Kochi..',
    price: '₹310',
    title: 'KSRTC Swift Multi-Axle Road Trip',
    legs: [
      {
        mode: 'bus',
        title: 'Bus: KSRTC SWIFT Super Fast Deluxe',
        instruction: 'NH 66 Coastal Route to Vytilla Mobility Hub',
        time: '4h 30m'
      },
      {
        mode: 'walk',
        title: 'Walk inside Vytilla Hub',
        instruction: 'Transfer between terminal bays',
        time: '5m'
      },
      {
        mode: 'bus',
        title: 'Bus: Kalamassery Connect',
        instruction: 'Direct shuttle to TinkerSpace campus',
        time: '25m'
      }
    ]
  }
];
