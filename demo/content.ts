import type {
  AgeGroupOption,
  DurationOption,
  SpecialOption,
  TagOption,
} from '~/types/tour'

// Sample tours for the demo. The places are real, the tours, prices, guides and travellers are made up.
export type DemoTour = {
  id: string
  title: string
  location: string
  price: number
  rate: number
  rateAmount: number
  featured?: boolean
  // Months (1-12) when the tour runs and the day it starts: the next such date after today is used
  months: number[]
  day: number
  season: string
  duration: DurationOption
  age: AgeGroupOption
  groupSize: number
  activity: string
  physical: string
  tags: TagOption[]
  specials: SpecialOption[]
  description: string
  images: string[]
  days: string[]
  inclusionText: string
  plus: string[]
  minus: string[]
  faqs: [question: string, answer: string][]
  reviews: [author: string, daysAgo: number, title: string, text: string][]
}

const ALL_YEAR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export const travellers: Record<string, string> = {
  marta: 'Marta Lindqvist',
  daniyar: 'Daniyar Omarov',
  julien: 'Julien Morel',
  saule: 'Saule Abenova',
  kenji: 'Kenji Mori',
  priya: 'Priya Raman',
  tomas: 'Tomas Novak',
  alina: 'Alina Kim',
  owen: 'Owen Hartley',
  zarina: 'Zarina Yusupova',
}

export const tours: DemoTour[] = [
  {
    id: 'charyn-canyon',
    title: 'Charyn Canyon: Valley of Castles',
    location: 'Almaty Region, Kazakhstan',
    price: 65, rate: 4.8, rateAmount: 86, featured: true,
    months: [3, 4, 5, 6, 9, 10, 11], day: 14, season: 'March to June, September to November',
    duration: '4 Hours to 1 Day', age: '7 & Up', groupSize: 12, activity: 'Canyon walk', physical: 'Easy',
    tags: ['Child Friendly', 'Away from the chaos'], specials: ['Free Cancellations', 'Entrada Specials'],
    description:
      'A full day from Almaty to the red towers of Charyn. We leave early to walk the Valley of Castles before the heat, eat lunch by the river and drive back along the canyon rim, where you see how deep it really is. The path is about three kilometres one way and almost flat, so it suits children who are used to walking.',
    images: ['/scenes/charyn-golden-0.svg', '/scenes/charyn-day-1.svg', '/scenes/charyn-dusk-2.svg', '/scenes/charyn-dawn-3.svg'],
    days: ['06:30 Pick-up in Almaty\n10:00 Walk down into the Valley of Castles\n12:30 Lunch by the Charyn river\n14:30 Rim viewpoint and tea from the thermos\n19:00 Back in Almaty'],
    inclusionText: 'Transport from Almaty, a guide and lunch are in the price. You only need water and shoes that do not mind dust.',
    plus: ['Minivan from Almaty and back', 'Guide, English and Russian', 'Lunch by the river', 'National park entrance fee'],
    minus: ['Ride back up from the river by park truck', 'Tips'],
    faqs: [
      ['Is there any shade?', 'Very little before the river. We walk in the morning and carry a hat for anyone who forgot theirs.'],
      ['Can I swim in the river?', 'No. The current is strong even when it looks calm.'],
      ['What if it rains?', 'The clay path gets slippery, so we move the trip to the next dry day or return your money.'],
    ],
    reviews: [
      ['marta', 38, 'Go in the morning', 'We had the valley almost to ourselves until eleven. Our guide knew exactly when the light reaches each wall.'],
      ['daniyar', 71, 'Good day with the kids', 'Two boys, eight and eleven, walked the whole way without complaints. Lunch was simple and tasty.'],
      ['tomas', 120, 'Long drive, worth it', 'Seven hours in the car in total, be ready for that. The rim stop at the end was the best part for me.'],
    ],
  },
  {
    id: 'kolsai-kaindy',
    title: 'Kolsai and Kaindy Lakes Weekend',
    location: 'Almaty Region, Kazakhstan',
    price: 190, rate: 4.9, rateAmount: 74, featured: true,
    months: [5, 6, 7, 8, 9, 10], day: 9, season: 'May to October',
    duration: '1 to 3 Days', age: '7 & Up', groupSize: 10, activity: 'Hiking', physical: 'Moderate',
    tags: ['Child Friendly', 'Away from the chaos'], specials: ['Free Cancellations', 'Discounted deals'],
    description:
      'Two days between spruce forest and cold green water. On Saturday you walk along the lower Kolsai lake and sleep in a guesthouse in the village of Saty. On Sunday an old off-road van takes you to Kaindy, where a forest has been standing under water since the 1911 earthquake.',
    images: ['/scenes/kolsai-day-0.svg', '/scenes/kaindy-day-0.svg', '/scenes/kolsai-dawn-1.svg', '/scenes/kaindy-mist-1.svg'],
    days: [
      '07:00 Leave Almaty, coffee stop in Shelek\n13:00 Lunch in Saty\n14:30 Walk along the lower Kolsai lake, or to the second lake if the group is quick\n20:00 Dinner in the guesthouse',
      '08:30 Off-road van to Lake Kaindy\n10:00 Walk to the viewpoint and down to the shore\n13:00 Lunch in Saty\n20:00 Back in Almaty',
    ],
    inclusionText: 'One price covers transport, the guesthouse and all meals from Saturday lunch to Sunday lunch.',
    plus: ['Transport from Almaty and off-road van', 'One night in a guesthouse, rooms for two or three', 'Four meals', 'Park fees'],
    minus: ['Boat rental on Kolsai', 'Horse to the second lake'],
    faqs: [
      ['How cold is it at night?', 'Even in July it can be 7 °C by the lake. Bring a warm layer.'],
      ['Is there hot water in the guesthouse?', 'Yes, there is a shower in every house and a banya on request.'],
      ['Can I swim?', 'You can, the water is around 6 to 8 °C. Most people last ten seconds.'],
    ],
    reviews: [
      ['priya', 44, 'Kaindy is strange and beautiful', 'The trees really do stand in the water like masts. Take the early van, by noon it gets busy.'],
      ['saule', 95, 'Guesthouse like at grandma’s', 'Baursaks for breakfast and a warm stove. The off-road van is bumpy, sit in front if you get car sick.'],
    ],
  },
  {
    id: 'kaindy-kayak',
    title: 'Kaindy Sunken Forest by Kayak',
    location: 'Almaty Region, Kazakhstan',
    price: 140, rate: 4.7, rateAmount: 29,
    months: [6, 7, 8, 9], day: 21, season: 'June to September',
    duration: '4 Hours to 1 Day', age: '13 & Up', groupSize: 6, activity: 'Kayaking', physical: 'Moderate',
    tags: ['Away from the chaos', 'Taking extra precautions'], specials: ['Private Groups', 'New on Entrada'],
    description:
      'A small group, three double kayaks and a lake full of tree trunks. We start from Saty at sunrise, when the water is flat and you can see the branches going down into the dark. No experience needed, the first half hour is a lesson near the shore.',
    images: ['/scenes/kaindy-dawn-2.svg', '/scenes/kaindy-golden-0.svg', '/scenes/kaindy-mist-1.svg'],
    days: ['05:30 Meet in Saty, drive up to the lake\n07:00 Safety talk and a short lesson\n07:30 Two hours on the water\n10:00 Breakfast on the shore\n12:30 Back in Saty'],
    inclusionText: 'All the gear comes with us. The water is cold all year, so wetsuits are not optional.',
    plus: ['Kayak, paddle, life vest and wetsuit', 'Instructor for every three people', 'Breakfast on the shore', 'Off-road van from Saty'],
    minus: ['Transport from Almaty to Saty', 'Night in Saty before the trip'],
    faqs: [
      ['What happens if I fall in?', 'You float in a vest and a wetsuit, and the instructor is next to you within a minute. We do not go out in wind.'],
      ['Is there a weight limit?', '110 kg per person.'],
      ['Can I bring a camera?', 'Yes, we give you a dry bag. Drones need a park permit.'],
    ],
    reviews: [
      ['kenji', 130, 'Quiet', 'Nobody spoke for the first twenty minutes. Very careful instructor.'],
      ['alina', 160, 'Worth getting up at five', 'By the time other people arrived we were eating breakfast.'],
    ],
  },
  {
    id: 'bozzhyra-ustyurt',
    title: 'Bozzhyra and the Ustyurt Plateau',
    location: 'Mangystau, Kazakhstan',
    price: 780, rate: 4.9, rateAmount: 41, featured: true,
    months: [4, 5, 9, 10], day: 18, season: 'April, May, September, October',
    duration: '3 Days or More', age: '13 & Up', groupSize: 8, activity: 'Off-road, camping', physical: 'Moderate',
    tags: ['Away from the chaos', 'Epic Challenges'], specials: ['Entrada Specials', 'Private Groups'],
    description:
      'Five days across the floor of an ancient sea. White tusks of Bozzhyra, the salt flat of Tuzbair, the underground mosque of Beket-Ata and nights in a tent with nobody around for a hundred kilometres. We drive two off-roaders with a cook, water for a week and a satellite phone.',
    images: ['/scenes/bozzhyra-golden-0.svg', '/scenes/bozzhyra-dusk-1.svg', '/scenes/bozzhyra-day-2.svg', '/scenes/bozzhyra-night-1.svg'],
    days: [
      'Meet at Aktau airport, drive to the Tuzbair salt flat, camp under the cliffs.',
      'Morning walk on the salt, then the long track to Bozzhyra. Sunset from the plateau, camp on the edge.',
      'The whole day in the valley: the tusks from below, sharks’ teeth in the clay, a slow lunch in the shade of a wall.',
      'Beket-Ata underground mosque and the canyon around it. Night in the pilgrims’ house.',
      'Back to Aktau by lunch, a swim in the Caspian if it is warm, evening flights.',
    ],
    inclusionText: 'We bring the camp, you bring a sleeping bag or rent ours.',
    plus: ['Two off-road cars with drivers', 'Tents, mats and a camp kitchen', 'All meals and drinking water', 'Guide and satellite phone'],
    minus: ['Flights to Aktau', 'Sleeping bag, $15 for the trip', 'Travel insurance'],
    faqs: [
      ['Is there a toilet and a shower?', 'There is a toilet tent. A shower is a warm bag of water every second day, and a real one on day four.'],
      ['Do you have mobile signal?', 'Almost none after Tuzbair. We carry a satellite phone for emergencies.'],
      ['What if the wind is strong?', 'We know sheltered places in every valley and change the route when needed.'],
    ],
    reviews: [
      ['julien', 66, 'Another planet, with good soup', 'I have never seen a place like this. The cook made fresh bread in a pan every morning.'],
      ['owen', 82, 'Bring a buff', 'Dust is everywhere, the views are worth it. Standing on the edge at sunset made me stop talking.'],
      ['zarina', 210, 'Well prepared team', 'One tyre went on day two and we lost only fifteen minutes.'],
    ],
  },
  {
    id: 'torysh-sherkala',
    title: 'Stone Balls of Torysh and Mount Sherkala',
    location: 'Mangystau, Kazakhstan',
    price: 230, rate: 4.6, rateAmount: 33,
    months: [3, 4, 5, 9, 10, 11], day: 6, season: 'March to May, September to November',
    duration: '1 to 3 Days', age: '3 & Up', groupSize: 8, activity: 'Sightseeing', physical: 'Easy',
    tags: ['Child Friendly', 'Away from the chaos'], specials: ['Free Cancellations'],
    description:
      'A valley where hundreds of round stones lie on the steppe, some as tall as a car. Children climb, adults argue about geology. The second day goes around Sherkala, a mountain that looks like a yurt from one side and a sleeping lion from the other.',
    images: ['/scenes/torysh-golden-0.svg', '/scenes/torysh-day-2.svg', '/scenes/torysh-dusk-1.svg'],
    days: [
      'Pick-up in Aktau at 08:00, Torysh valley, lunch, the white Airakty castles in the evening. Night in a guesthouse in Shetpe.',
      'Walk around Sherkala, the old caravanserai of Kyzylkala, Samal gorge with a stream and real shade. Aktau by 19:00.',
    ],
    inclusionText: 'An easy trip with a real bed. The car can be fitted with a child seat.',
    plus: ['Off-road car with driver', 'Guide', 'Guesthouse in Shetpe', 'Two lunches, dinner and breakfast'],
    minus: ['Flights to Aktau', 'Drinks other than water and tea'],
    faqs: [
      ['Is it fine for a four-year-old?', 'Yes. The longest walk is an hour and the drives are split by stops.'],
      ['Where did the stones come from?', 'They grew in the mud of a warm sea, layer by layer, like a pearl. The guide will show you one that split in half.'],
      ['Do you have child seats?', 'Yes, tell us the age when you book.'],
    ],
    reviews: [['saule', 58, 'My daughter still talks about it', 'She named eleven stones. The guide remembered all the names on the way back.']],
  },
  {
    id: 'turkistan-yasawi',
    title: 'Turkistan and the Mausoleum of Yasawi',
    location: 'Turkistan Region, Kazakhstan',
    price: 165, rate: 4.7, rateAmount: 52,
    months: ALL_YEAR, day: 11, season: 'All year, spring is best',
    duration: '1 to 3 Days', age: '3 & Up', groupSize: 14, activity: 'History, city walk', physical: 'Easy',
    tags: ['Child Friendly', 'Taking extra precautions'], specials: ['Discounted deals', 'Free Cancellations'],
    description:
      'Timur ordered this mausoleum at the end of the 14th century and never saw it finished: the front still has the original scaffolding beams. We take two days, with the ruins of Otrar and the shrine of Arystan Bab on the way, and see the tiles both in the morning and after dark.',
    images: ['/scenes/turkistan-day-1.svg', '/scenes/turkistan-golden-0.svg', '/scenes/turkistan-dusk-2.svg'],
    days: [
      'Meet at Shymkent station or airport, Otrar and Arystan Bab, evening walk around the lit mausoleum in Turkistan.',
      'Inside the mausoleum with a historian, the underground mosque, lunch, free time in the old town, transfer to Shymkent by 18:00.',
    ],
    inclusionText: 'Tickets are bought in advance, so you do not stand in line.',
    plus: ['Transport from Shymkent', 'Historian guide', 'Hotel in the centre, breakfast', 'All entrance tickets'],
    minus: ['Train or flight to Shymkent', 'Lunches and dinners'],
    faqs: [
      ['Is there a dress code?', 'Shoulders and knees covered. Women can borrow a scarf at the entrance.'],
      ['Can I take pictures inside?', 'Without a flash, and not near the tomb.'],
      ['Is it suitable for a wheelchair?', 'The square and the main hall, yes. The underground mosque has steep stairs.'],
    ],
    reviews: [
      ['zarina', 27, 'Stay for the evening', 'During the day it is grand, at night with the lights on it is quiet and personal.'],
      ['tomas', 140, 'The guide makes the trip', 'I expected dates and names, and got stories about builders who left in a hurry.'],
    ],
  },
  {
    id: 'altyn-emel-dune',
    title: 'Singing Dune in Altyn-Emel',
    location: 'Zhetysu Region, Kazakhstan',
    price: 175, rate: 4.6, rateAmount: 38,
    months: [4, 5, 6, 9, 10], day: 23, season: 'April to June, September, October',
    duration: '1 to 3 Days', age: '7 & Up', groupSize: 10, activity: 'Dune walk, wildlife', physical: 'Moderate',
    tags: ['Child Friendly', 'Away from the chaos'], specials: ['Free Cancellations', 'Discounted deals'],
    description:
      'When the sand is dry and you slide down the slope, the dune hums like a small plane. It is 150 metres high and takes about forty minutes to climb. On the way we look for goitered gazelles and kulans, and stop at a willow that is said to be seven hundred years old.',
    images: ['/scenes/dunes-golden-0.svg', '/scenes/dunes-dawn-1.svg', '/scenes/dunes-dusk-2.svg'],
    days: [
      '08:00 Leave Almaty\n13:00 Lunch in Basshi\n15:00 Old willow and the springs\n18:00 Climb the Singing Dune for sunset\n21:00 Dinner in the guesthouse',
      '07:00 Safari drive to look for gazelles and kulans\n12:00 Lunch\n18:00 Back in Almaty',
    ],
    inclusionText: 'We time the climb for the evening, when the sand is no longer hot.',
    plus: ['Transport from Almaty', 'Park permit and ranger', 'Guesthouse in Basshi', 'Four meals'],
    minus: ['Sandboard rental, $10', 'Tips'],
    faqs: [
      ['Does it really sing?', 'If the sand is dry, yes. After rain it stays silent for a day or two.'],
      ['What shoes are best?', 'Ones you can take off. Most people climb barefoot in the evening.'],
      ['Will we see animals for sure?', 'Gazelles almost always, kulans about every second time.'],
    ],
    reviews: [
      ['owen', 77, 'It hums!', 'I was sure it was a tourist story. Then the whole slope started to vibrate under me.'],
      ['alina', 101, 'Harder than it looks', 'Two steps up, one step down. The view from the ridge pays for it.'],
    ],
  },
  {
    id: 'aktau-mountains',
    title: 'Aktau Mountains Photo Trip',
    location: 'Zhetysu Region, Kazakhstan',
    price: 320, rate: 4.8, rateAmount: 17,
    months: [4, 5, 9, 10], day: 2, season: 'April, May, September, October',
    duration: '1 to 3 Days', age: '13 & Up', groupSize: 6, activity: 'Photography', physical: 'Moderate',
    tags: ['Away from the chaos'], specials: ['New on Entrada', 'Private Groups'],
    description:
      'Three days for people who want to wait for the light. Striped clay hills in white, red and orange, two sunrises and two sunsets, and a photographer who helps with settings but does not lecture. A phone is fine, a tripod is better.',
    images: ['/scenes/aktau-day-0.svg', '/scenes/aktau-golden-1.svg', '/scenes/aktau-dusk-2.svg'],
    days: [
      'Almaty to Basshi, first sunset at the white part of Aktau.',
      'Sunrise in the red canyon, long lunch break while the sun is high, volcanic Katutau in the afternoon, sunset from the ridge.',
      'Last sunrise, breakfast, photo review over tea and the road home.',
    ],
    inclusionText: 'The schedule follows the sun, not the restaurant.',
    plus: ['Off-road car', 'Photographer guide', 'Two nights in a guesthouse', 'All meals'],
    minus: ['Camera and tripod', 'Insurance for your gear'],
    faqs: [
      ['I only have a phone. Is that a problem?', 'No, about half of the group usually shoots on phones.'],
      ['Can I fly a drone?', 'Only with a park permit. Ask us two weeks ahead and we will apply for you.'],
      ['How early are the sunrises?', 'We leave the guesthouse around 04:30 in May and 06:00 in October.'],
    ],
    reviews: [['kenji', 61, 'Patient guide', 'We waited forty minutes for one cloud. He was right.']],
  },
  {
    id: 'baikonur-launch',
    title: 'Baikonur: See a Rocket Launch',
    location: 'Baikonur, Kazakhstan',
    price: 2900, rate: 4.9, rateAmount: 24, featured: true,
    months: [3, 4, 6, 7, 9, 10, 12], day: 26, season: 'On launch dates',
    duration: '3 Days or More', age: '7 & Up', groupSize: 16, activity: 'Space history', physical: 'Easy',
    tags: ['Epic Challenges', 'Taking extra precautions'], specials: ['Entrada Specials'],
    description:
      'You watch the rocket roll out at dawn, and two days later you stand in the steppe while it leaves. Between that: the cosmodrome museum, the pad where Gagarin started from, and the town with murals and camels. Access needs a permit, so book early.',
    images: ['/scenes/baikonur-dawn-0.svg', '/scenes/baikonur-night-1.svg', '/scenes/baikonur-dusk-2.svg'],
    days: [
      'Flight or train to Baikonur, documents check, hotel, evening walk through the town.',
      'Rollout at sunrise: the train with the rocket passes about 100 metres away. Museum in the afternoon.',
      'Gagarin’s Start and the integration building, dinner with a retired launch engineer.',
      'Launch day. We are at the viewing point two hours before. Then a very loud minute.',
    ],
    inclusionText: 'The permit takes time: we need a scan of your documents at least 45 days before the start.',
    plus: ['Access permit', 'Hotel for three nights', 'Bus and guide at the cosmodrome', 'Breakfasts and one dinner'],
    minus: ['Flights to Baikonur or Kyzylorda', 'Lunches', 'Travel insurance'],
    faqs: [
      ['What if the launch is delayed?', 'Short delays happen. If it moves by more than two days, you can come on the next date for free.'],
      ['How far from the rocket are we?', 'Rollout around 100 metres, launch from the official viewing point a few kilometres away.'],
      ['Can children go?', 'From seven years old, with ear protection. We bring it.'],
    ],
    reviews: [
      ['owen', 49, 'You feel it in your chest', 'The sound arrives after the light. I cried and I am not that kind of person.'],
      ['priya', 156, 'Paperwork was painless', 'They checked my documents twice and reminded me about everything.'],
    ],
  },
  {
    id: 'burabay-family',
    title: 'Burabay Lakes Family Weekend',
    location: 'Akmola Region, Kazakhstan',
    price: 155, rate: 4.5, rateAmount: 61,
    months: ALL_YEAR, day: 16, season: 'All year, swimming in July',
    duration: '1 to 3 Days', age: '1 & Up', groupSize: 15, activity: 'Walks, boats', physical: 'Easy',
    tags: ['Child Friendly'], specials: ['Discounted deals', 'Free Cancellations'],
    description:
      'Pines, granite and a lake with a rock that looks like a sphinx. Two unhurried days from Astana with short walks, a boat ride in summer and a sledge in winter. The hotel has a children’s room and dinner at seven, not at nine.',
    images: ['/scenes/burabay-day-0.svg', '/scenes/burabay-golden-1.svg', '/scenes/burabay-mist-2.svg'],
    days: [
      '09:00 Leave Astana\n12:30 Lunch\n14:00 Walk to the Okzhetpes rock, boats to Zhumbaktas in summer\n19:00 Dinner in the hotel',
      '10:00 Bolektau viewpoint, about an hour up and down\n13:00 Lunch\n17:00 Back in Astana',
    ],
    inclusionText: 'Everything is planned around naps and snacks.',
    plus: ['Bus from Astana, child seats', 'Hotel with breakfast and dinner', 'Boat ride or sledge', 'Guide'],
    minus: ['Lunches', 'Bike rental'],
    faqs: [
      ['Is a stroller fine?', 'On the lake path, yes. For Bolektau we lend a carrier.'],
      ['Do babies pay?', 'Under three it is free if they share a bed with you.'],
      ['Is there anything to do in winter?', 'Sledges, cross-country skis and fishing through the ice.'],
    ],
    reviews: [
      ['daniyar', 33, 'Finally rested', 'First trip with a baby where nobody was in a hurry.'],
      ['saule', 190, 'Boat queue', 'Boats are busy on Saturday, on Sunday morning we were alone.'],
    ],
  },
  {
    id: 'big-almaty-peak',
    title: 'Big Almaty Peak Trek',
    location: 'Ile-Alatau, Kazakhstan',
    price: 95, rate: 4.7, rateAmount: 45,
    months: [6, 7, 8, 9], day: 12, season: 'June to September',
    duration: '4 Hours to 1 Day', age: '18 & Up', groupSize: 8, activity: 'Mountain trek', physical: 'Hard',
    tags: ['Epic Challenges', 'Taking extra precautions'], specials: ['Private Groups'],
    description:
      'The pyramid you see from every window in Almaty, 3,681 metres. The trail is steep and rocky, without climbing gear, about six hours up and down. From the top you see the turquoise lake on one side and the whole city on the other.',
    images: ['/scenes/alatau-day-0.svg', '/scenes/alpineLake-golden-2.svg', '/scenes/alatau-golden-2.svg'],
    days: ['04:30 Pick-up in Almaty\n06:00 Start from 2,500 m\n10:30 Summit, tea and pictures\n14:30 Back at the car\n16:00 Almaty'],
    inclusionText: 'We turn around at 12:00 wherever we are. It is a rule, not a suggestion.',
    plus: ['Mountain guide, one for four people', 'Transport', 'Trekking poles and helmet', 'Snacks and tea'],
    minus: ['Boots, ankle high', 'Border zone pass for foreigners, we help to get it'],
    faqs: [
      ['How fit should I be?', 'You should be able to walk 15 km with a small backpack without being destroyed the next day.'],
      ['What about altitude?', 'Some people get a headache. Sleep well, drink water and tell the guide early.'],
      ['Do you go in bad weather?', 'No. We decide the evening before and move the date for free.'],
    ],
    reviews: [['tomas', 118, 'Honest difficulty', 'They write hard and it is hard. The guide kept a slow pace and everyone got to the top.']],
  },
  {
    id: 'big-almaty-lake',
    title: 'Big Almaty Lake Morning Walk',
    location: 'Ile-Alatau, Kazakhstan',
    price: 35, rate: 4.4, rateAmount: 68,
    months: [4, 5, 6, 7, 8, 9, 10], day: 5, season: 'April to October',
    duration: '1 to 4 Hours', age: '7 & Up', groupSize: 12, activity: 'Easy hike', physical: 'Easy',
    tags: ['Child Friendly', 'Taking extra precautions'], specials: ['Free Cancellations', 'Discounted deals'],
    description:
      'Four hours, one lake and back in the city for lunch. The water changes from milky green in May to deep turquoise in September. It is a drinking water reservoir, so nobody swims, and that is why it stays so clean.',
    images: ['/scenes/alpineLake-day-0.svg', '/scenes/alpineLake-dawn-1.svg', '/scenes/alpineLake-golden-2.svg'],
    days: ['07:00 Pick-up in the centre\n08:15 Walk along the old pipe with the view\n09:15 Lake viewpoint, tea\n11:00 Back in Almaty'],
    inclusionText: 'Light and short: a backpack with water is enough.',
    plus: ['Transport from the centre', 'Guide', 'Tea and pastries', 'Park fee'],
    minus: ['Lunch'],
    faqs: [
      ['Do I need documents?', 'Yes, take your ID or passport, the lake is close to the border zone.'],
      ['Can I go down to the water?', 'No, only to the viewpoints above it.'],
      ['How much walking is it?', 'About 4 km in total, with one steep part.'],
    ],
    reviews: [
      ['marta', 81, 'Perfect before a flight', 'I was at the airport by two in the afternoon with mountain dust on my shoes.'],
      ['alina', 97, 'Nice and short', 'Good for guests who do not hike. Go early, the parking fills up.'],
    ],
  },
  {
    id: 'song-kul-yurts',
    title: 'Song-Kul: Three Nights in a Yurt',
    location: 'Naryn Region, Kyrgyzstan',
    price: 540, rate: 4.9, rateAmount: 47, featured: true,
    months: [6, 7, 8, 9], day: 8, season: 'June to September',
    duration: '3 Days or More', age: '7 & Up', groupSize: 10, activity: 'Horse riding', physical: 'Moderate',
    tags: ['Away from the chaos', 'Child Friendly'], specials: ['Entrada Specials', 'Free Cancellations'],
    description:
      'A lake at three thousand metres with no village, no road noise and no signal. You live with a family that brings its herd here every summer, ride a horse along the shore and learn why kumis tastes different in every yurt.',
    images: ['/scenes/yurts-golden-1.svg', '/scenes/yurts-day-0.svg', '/scenes/yurts-dusk-2.svg'],
    days: [
      'Bishkek to Kochkor, a felt workshop, then up the Kalmak-Ashuu pass to the lake. Dinner in the yurt.',
      'First ride along the shore with a herder. Free afternoon: swim if you are brave, sleep if you are wise.',
      'Day ride to the petroglyphs at Tash-Tulga, evening of stories and komuz.',
      'Breakfast, goodbye tea, back to Bishkek by 17:00.',
    ],
    inclusionText: 'Part of the price goes straight to the family that hosts you.',
    plus: ['Transport from Bishkek', 'Three nights in a yurt, warm blankets', 'All meals', 'Horse and herder for two days'],
    minus: ['Flights to Bishkek', 'Drinks other than tea and kumis'],
    faqs: [
      ['I have never been on a horse.', 'Most guests have not. The horses are calm and a herder rides next to you.'],
      ['Is it cold?', 'At night down to 2 °C even in July. The yurt has a stove.'],
      ['I am vegetarian.', 'Tell us in the booking and the family will cook without meat. Expect a lot of bread, cream and jam.'],
    ],
    reviews: [
      ['julien', 104, 'No signal, no problem', 'On the second day I stopped reaching for my phone. My horse was called Akula.'],
      ['marta', 133, 'Warm people', 'Our host mother put an extra blanket on me at night, as if I was one of her own.'],
    ],
  },
  {
    id: 'pamir-highway',
    title: 'Pamir Highway: Osh to Dushanbe',
    location: 'Kyrgyzstan and Tajikistan',
    price: 2450, rate: 4.8, rateAmount: 19, featured: true,
    months: [6, 7, 8, 9], day: 3, season: 'June to September',
    duration: '3 Days or More', age: '18 & Up', groupSize: 6, activity: 'Road trip', physical: 'Hard',
    tags: ['Epic Challenges', 'Away from the chaos'], specials: ['Private Groups', 'Entrada Specials'],
    description:
      'Ten days on one of the highest roads in the world. Lake Karakul, the Ak-Baital pass at 4,655 metres, the Wakhan valley with Afghanistan across the river, and hot springs after the longest day. Two cars, six guests and drivers who have fixed everything that can break here.',
    images: ['/scenes/pamir-day-0.svg', '/scenes/pamir-golden-1.svg', '/scenes/pamir-dawn-2.svg'],
    days: [
      'Meet in Osh, plov at the bazaar, briefing and car check.',
      'Osh to Sary-Tash, first view of Peak Lenin.',
      'Kyzyl-Art pass and the border, night by Lake Karakul.',
      'Ak-Baital pass, 4,655 m, down to Murghab.',
      'Shaymak or a rest day, depending on how everyone feels.',
      'Alichur and the salt lakes, first village of the Wakhan.',
      'Yamchun fortress and the Bibi Fatima hot spring.',
      'Ishkashim to Khorog along the Panj river.',
      'Khorog to Kalai-Khumb, the longest day.',
      'Last pass and Dushanbe by the evening, dinner together.',
    ],
    inclusionText: 'We carry oxygen, spare parts and enough patience.',
    plus: ['Two off-road cars with drivers', 'Guesthouses and breakfasts and dinners', 'Pamir region permit', 'Guide, oxygen and first-aid kit'],
    minus: ['Flights to Osh and from Dushanbe', 'Tajik visa if you need one', 'Lunches on the road'],
    faqs: [
      ['How do you deal with altitude?', 'We gain height slowly, sleep low where possible and have oxygen in both cars.'],
      ['How long are the drives?', 'Usually five to seven hours a day with stops, once about ten.'],
      ['What if the border is closed?', 'Then we run the same number of days on the Tajik side, from Dushanbe and back.'],
    ],
    reviews: [
      ['kenji', 112, 'The best road of my life', 'Bring snacks and good music. Our driver sang better than the music.'],
      ['priya', 150, 'Not a holiday, a journey', 'Basic toilets, thin air and a sky I will not forget.'],
    ],
  },
  {
    id: 'samarkand-evening',
    title: 'Samarkand by Evening Light',
    location: 'Samarkand, Uzbekistan',
    price: 260, rate: 4.8, rateAmount: 57,
    months: ALL_YEAR, day: 19, season: 'All year, April and October are best',
    duration: '1 to 3 Days', age: '3 & Up', groupSize: 12, activity: 'City walk, food', physical: 'Easy',
    tags: ['Child Friendly', 'Taking extra precautions'], specials: ['Free Cancellations'],
    description:
      'Everyone sees the Registan at noon, together with everyone else. We come when the buses have left. Three days with slow mornings, a paper mill, bread from the oven at Siab bazaar and walks through Shah-i-Zinda in the last hour of sun.',
    images: ['/scenes/registan-golden-2.svg', '/scenes/registan-night-1.svg', '/scenes/registan-day-0.svg', '/scenes/registan-dusk-0.svg'],
    days: [
      'Fast train from Tashkent, lunch, rest. Registan from 17:00 until the lights come on.',
      'Siab bazaar for breakfast, Bibi-Khanym, paper mill in Konigil, Shah-i-Zinda before sunset.',
      'Ulugh Beg’s observatory, plov at midday, afternoon train back.',
    ],
    inclusionText: 'We buy tickets for the late hours in advance, so you walk straight in.',
    plus: ['Fast train from Tashkent and back', 'Small hotel near the Registan', 'Guide for three days', 'Entrance tickets and one plov'],
    minus: ['Flights to Tashkent', 'Other lunches and dinners'],
    faqs: [
      ['Is it too hot in summer?', 'July reaches 38 °C. We stay inside from noon to five and walk in the evening.'],
      ['Is the water safe?', 'Drink bottled water. We give you two bottles a day.'],
      ['Can I add Bukhara?', 'Yes, it is 90 minutes further by train. Write it in the booking and we will send a plan.'],
    ],
    reviews: [
      ['marta', 21, 'Empty square', 'At nine in the evening there were maybe twenty people. We just sat on the steps.'],
      ['daniyar', 88, 'The bread!', 'I brought six loaves home. They really do stay fresh for a week.'],
    ],
  },
  {
    id: 'assy-stargazing',
    title: 'Stargazing on the Assy Plateau',
    location: 'Almaty Region, Kazakhstan',
    price: 145, rate: 4.8, rateAmount: 31,
    months: [5, 6, 7, 8, 9, 10], day: 28, season: 'May to October, around the new moon',
    duration: '1 to 3 Days', age: '7 & Up', groupSize: 10, activity: 'Astronomy, camping', physical: 'Easy',
    tags: ['Away from the chaos', 'Child Friendly'], specials: ['New on Entrada', 'Free Cancellations'],
    description:
      'One night at 2,600 metres next to the old observatory, far from city light. An astronomer brings a telescope and a green laser, you bring warm socks. We choose dates near the new moon, when the Milky Way runs from one ridge to the other.',
    images: ['/scenes/assy-night-0.svg', '/scenes/assy-dusk-2.svg', '/scenes/assy-night-1.svg'],
    days: [
      '12:00 Leave Almaty, Turgen gorge and the Bear waterfall\n18:00 Camp and dinner\n21:30 Telescope: planets, clusters, a galaxy or two\nLater: hot chocolate and shooting stars',
      '09:00 Breakfast with a view, walk to the observatory domes\n16:00 Back in Almaty',
    ],
    inclusionText: 'Tents are up when you arrive. Winter sleeping bags are included, you will need them.',
    plus: ['Off-road van from Almaty', 'Astronomer with a telescope', 'Tent, mat and warm sleeping bag', 'Dinner and breakfast'],
    minus: ['Camera tripod, $5', 'Entry inside the observatory, if it is open'],
    faqs: [
      ['What if it is cloudy?', 'We look at the forecast two days ahead and offer another date or your money back.'],
      ['Can children stay up?', 'They always do. There is a hammock for those who do not.'],
      ['Can I take pictures of the sky?', 'Yes, the astronomer will help with settings, even on a phone.'],
    ],
    reviews: [
      ['alina', 72, 'Saturn is real', 'I saw the rings with my own eyes and shouted. Sorry, neighbours.'],
      ['kenji', 109, 'Cold and wonderful', 'Three degrees in August. The sleeping bags are serious ones.'],
    ],
  },
  {
    id: 'moynaq-aral',
    title: 'Moynaq and the Ships of the Aral Sea',
    location: 'Karakalpakstan, Uzbekistan',
    price: 410, rate: 4.6, rateAmount: 22,
    months: [3, 4, 5, 9, 10, 11], day: 15, season: 'March to May, September to November',
    duration: '3 Days or More', age: '13 & Up', groupSize: 8, activity: 'Off-road, history', physical: 'Moderate',
    tags: ['Away from the chaos', 'Epic Challenges'], specials: ['Private Groups'],
    description:
      'Fishing boats stand in the sand where the sea was sixty years ago. We drive on across the old seabed to where the water is now, camp on the cliff and swim in salt that holds you like a chair. Back in Nukus, the Savitsky museum shows another thing that almost disappeared.',
    images: ['/scenes/moynaq-day-0.svg', '/scenes/moynaq-golden-1.svg', '/scenes/moynaq-dusk-2.svg'],
    days: [
      'Nukus, the Savitsky museum, drive to Moynaq, ships at sunset.',
      'Across the seabed to the shore, a gas flare, a ghost airstrip, camp above the water.',
      'Sunrise over the Aral, swim, Ustyurt cliffs, yurt camp.',
      'Mizdakhan necropolis and Nukus airport by 16:00.',
    ],
    inclusionText: 'A sad and beautiful route. We talk about it honestly.',
    plus: ['Two off-road cars', 'Guide', 'Camp, yurt and one hotel night', 'All meals after day one'],
    minus: ['Flights to Nukus', 'Alcohol'],
    faqs: [
      ['Is the dust dangerous?', 'We do not go in strong wind and give masks for the seabed drive.'],
      ['Can I climb on the ships?', 'It is not allowed any more, and the metal is thin.'],
      ['Is there still water in the sea?', 'In the western part, yes, very salty and deep blue.'],
    ],
    reviews: [['zarina', 92, 'Everyone should see it', 'My grandfather worked in Moynaq. I finally understood his silence.']],
  },
  {
    id: 'almaty-kok-tobe',
    title: 'Almaty Evening Walk to Kok-Tobe',
    location: 'Almaty, Kazakhstan',
    price: 20, rate: 4.5, rateAmount: 64,
    months: ALL_YEAR, day: 4, season: 'All year',
    duration: '1 to 4 Hours', age: '3 & Up', groupSize: 15, activity: 'City walk', physical: 'Easy',
    tags: ['Child Friendly'], specials: ['Discounted deals', 'Free Cancellations'],
    description:
      'Three hours from the old Green Bazaar to the hill above the city. Coffee where students drink it, a wooden cathedral built without nails in the frame, courtyards with apple trees, then the cable car up for sunset and the lights.',
    images: ['/scenes/almaty-dusk-0.svg', '/scenes/almaty-golden-2.svg', '/scenes/almaty-night-1.svg'],
    days: ['17:00 Meet at the Green Bazaar, taste kurt and dried apricots\n18:00 Panfilov park and the cathedral\n19:00 Cable car to Kok-Tobe\n20:00 Free time at the top'],
    inclusionText: 'Your first evening in the city, sorted.',
    plus: ['Local guide', 'Tasting at the bazaar', 'Cable car up'],
    minus: ['Way down: cable car or bus', 'Dinner'],
    faqs: [
      ['What if I am late?', 'Write to the guide, the group can be joined in the park at 18:00.'],
      ['Is it fine with a stroller?', 'Yes, the whole route is paved.'],
      ['Do you go in the rain?', 'Yes, with umbrellas. In a storm the cable car stops and we take a bus.'],
    ],
    reviews: [
      ['owen', 16, 'Great first night', 'Landed at noon, by nine I knew where to eat for the rest of the week.'],
      ['julien', 54, 'Try the kurt', 'Salty rock hard cheese. I hated the first one and bought a bag.'],
    ],
  },
  {
    id: 'shymbulak-cable-car',
    title: 'Shymbulak by Cable Car',
    location: 'Ile-Alatau, Kazakhstan',
    price: 75, rate: 4.6, rateAmount: 59,
    months: [12, 1, 2, 3, 4, 6, 7, 8], day: 29, season: 'Snow from December to April, hikes in summer',
    duration: '4 Hours to 1 Day', age: '3 & Up', groupSize: 10, activity: 'Snow, viewpoints', physical: 'Easy',
    tags: ['Child Friendly', 'Taking extra precautions'], specials: ['New on Entrada', 'Free Cancellations'],
    description:
      'From the city to 3,200 metres in under an hour, without walking. In winter there is a first ski lesson on the gentle slope, in summer a short path along the ridge. At the top it is always colder than you think, so we carry spare jackets.',
    images: ['/scenes/alatau-day-1.svg', '/scenes/alatau-dawn-1.svg', '/scenes/alatau-mist-2.svg'],
    days: ['09:00 Pick-up, the Medeu skating rink\n10:00 Cable car to Shymbulak, 2,260 m\n10:30 Ski lesson or ridge walk\n13:00 Lunch with a view\n14:00 Up to the Talgar pass, 3,200 m\n16:30 Back in the city'],
    inclusionText: 'Cable car tickets for all three stages are in the price.',
    plus: ['All cable car tickets', 'One-hour lesson with an instructor', 'Transport in the city', 'Spare jackets'],
    minus: ['Ski or snowboard rental', 'Lunch'],
    faqs: [
      ['Can small children go to 3,200 m?', 'From three years old, for a short visit. Babies stay at the middle station.'],
      ['I cannot ski at all.', 'Then you are the person this lesson is for.'],
      ['Does wind stop the lift?', 'Sometimes at the last stage. Then we return a part of the ticket price.'],
    ],
    reviews: [['saule', 12, 'First time on skis at 43', 'I fell nine times and booked another lesson.']],
  },
  {
    id: 'baikonur-online',
    title: 'Baikonur Online: Launch Pad with an Engineer',
    location: 'Live on video',
    price: 12, rate: 4.3, rateAmount: 26,
    months: ALL_YEAR, day: 21, season: 'All year, every second Saturday',
    duration: 'Upto 1 Hour', age: '7 & Up', groupSize: 30, activity: 'Live video tour', physical: 'None',
    tags: ['Virtual Experiences', 'Child Friendly'], specials: ['New on Entrada', 'Discounted deals'],
    description:
      'Fifty minutes with a retired launch engineer who shows the pad on a model and on archive photos, explains what the arms do and why the rocket is thinner at the top. Then twenty minutes for questions. Children ask the best ones.',
    images: ['/scenes/baikonur-day-2.svg', '/scenes/baikonur-dawn-0.svg', '/scenes/baikonur-dusk-2.svg'],
    days: ['18:00 Almaty time, join by the link\n18:05 What stands on the pad and why\n18:40 Your questions'],
    inclusionText: 'You need a screen and a quiet room.',
    plus: ['Live guide in English or Russian', 'Recording for seven days', 'Paper rocket to print and build'],
    minus: ['Popcorn'],
    faqs: [
      ['Do I need to install anything?', 'No, the link opens in the browser.'],
      ['Can a whole class join?', 'Yes, one ticket per screen.'],
      ['What if I miss it?', 'The recording is available for a week.'],
    ],
    reviews: [['priya', 30, 'My son built four rockets', 'He asked why rockets do not fall over and got a real answer.']],
  },
]

export const guides = [
  {
    id: 'timur', fullname: 'Timur Akhmetov', imageUrl: '/guides/timur.svg',
    about: 'Mountain guide from Almaty. Leads the Big Almaty Peak trek and knows every spring between Medeu and Turgen.',
    journey: 'Started as a volunteer in mountain rescue, guides since 2014. Will turn the group around because of one bad cloud.',
  },
  {
    id: 'aigerim', fullname: 'Aigerim Sadykova', imageUrl: '/guides/aigerim.svg',
    about: 'Geologist who walks through Charyn and Altyn-Emel and explains the layers with a piece of cake.',
    journey: 'Spent six seasons on field expeditions before showing the same places to travellers.',
  },
  {
    id: 'bakyt', fullname: 'Bakyt Usenov', imageUrl: '/guides/bakyt.svg',
    about: 'Herder and host at Song-Kul. Teaches you to ride in one morning and to play komuz in one evening, almost.',
    journey: 'His family has brought horses to the lake every summer for four generations.',
  },
  {
    id: 'nilufar', fullname: 'Nilufar Karimova', imageUrl: '/guides/nilufar.svg',
    about: 'Historian from Samarkand. Prefers the Registan after the buses leave and always knows whose bread is best today.',
    journey: 'Worked in the museum archive for eight years, now leads walks in Samarkand and Turkistan.',
  },
  {
    id: 'ruslan', fullname: 'Ruslan Beisenov', imageUrl: '/guides/ruslan.svg',
    about: 'Driver and guide in Mangystau. Finds Bozzhyra without a map and a place without wind for every camp.',
    journey: 'Repaired geologists’ trucks in Aktau, then started taking people to the places he saw through the windscreen.',
  },
]
