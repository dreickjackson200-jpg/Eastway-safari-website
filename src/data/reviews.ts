export interface ManualReview {
  id: string
  author: string
  origin?: string
  tripType?: string
  packageName: string
  source: 'Tripadvisor'
  rating: 5
  title: string
  date: string
  quote: string
}

export const MANUAL_REVIEWS: ManualReview[] = [
  {
    id: 'ta-christine-2024',
    author: 'Christine',
    origin: 'Bregenz, Austria',
    tripType: 'Solo',
    packageName: 'Arusha & Safari',
    source: 'Tripadvisor',
    rating: 5,
    title: 'A blast',
    date: '2024-05',
    quote:
      'It was a blast. The time in Arusha and on Safari with you guys couldn’t have been better. I enjoyed every second! Asante sana',
  },
  {
    id: 'ta-federico-2023',
    author: 'Federico C',
    tripType: 'Solo',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Amazing safari',
    date: '2024-01',
    quote:
      'Everything was perfect and they managed pickup and drop off for every place. Pretty good the logistic and staff.',
  },
  {
    id: 'ta-surya-2023',
    author: 'Surya B',
    origin: 'Dubai, United Arab Emirates',
    tripType: 'Friends',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Thanks Ricky and Eastway Adventures',
    date: '2023-04',
    quote:
      'An Amazing time I had at Serengeti and Ngorangoro safari. I would like to thank and appreciate Ricky/Eastway Adventure. They were so supportive and have great customer services. Keep up the same',
  },
  {
    id: 'ta-natalia-2021',
    author: 'Natalia J',
    tripType: 'Friends',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Best choice ever',
    date: '2021-10',
    quote:
      'It’s was nice to meet Rick who arranged a best luxurious trip for I and my friends who enjoyed every second on land of Tanzania, Eastway was the best choice ever with well trained guides the company consider the pandemic COVID-19 and all the guides and everyone involved is COVID-19 negative or vaccinated.My best appreciation to Eastway Adventure LTD',
  },
  {
    id: 'ta-peter-2021',
    author: 'Peter',
    origin: 'London, United Kingdom',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Unbeliveabe Experience',
    date: '2021-02',
    quote:
      "Got recommended EastWay Adventures by a local in Zanzibar, and I'm forever grateful I choose them to do the Safari with for me and my friends. Christian planned us a personalised trip for 4 days which included a basic walk/climb up to the 1st camp of Mount Kilimanjaro. But our favorite part have to be the wild animals we've seen in Serengeti and Ngorongoro National Parks. We've experienced National Geographic in 5D! Thanks again Christian and Rickson. A trip that I will never forget. If I was to come back to Tanzania in 5 maybe 10 years I'll def hit you up again.",
  },
  {
    id: 'ta-sharon-2021',
    author: 'sharon kyara',
    origin: 'Dar es Salaam, Tanzania',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'qualiefied services',
    date: '2021-01',
    quote:
      'it was a pleasure meeting Rick and Christian who organized my trip which included offers that i didnt expect. Ive seen lions,leopards,elephants,zebras,hyena...etc. The weather and nature was amazin, Eastway is a company that every traveller should book for best moments in your safari Thanks for your great hospitality Rick and Chris',
  },
  {
    id: 'ta-svetik-2021',
    author: 'Svetik M',
    tripType: 'Solo',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Best Safari ever!',
    date: '2021-01',
    quote:
      'Well organised tour with friendly and attentive guides. I’ve seen Big 5 five there and enjoyed the best views for photos🤩 Big thanks to Chris and Rick!🥳',
  },
  {
    id: 'ta-harry-2020',
    author: 'Harry B',
    tripType: 'Solo',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Great Experience',
    date: '2020-12',
    quote:
      'As a solo traveller I was very well looked after by Christian and Rick who run Eastway Adventures. My trip from Zanzibar included transport to Arusha through Dar Es Salaam, then to Kilamanjaro summit, 4-day safari, and a visit to the Habzabe tribe (at least a day or 2 recommended to enjoy this after a safari). All experiences fully recommended. Professionally organised and provided support before, during, and after trip while travelling in Tanzania. Cheers guys, will be back 🤙🏼🤙🏼',
  },
  {
    id: 'ta-volodymyr-2020',
    author: 'Volodymyr Z',
    origin: 'Lviv, Ukraine',
    packageName: 'Serengeti & Ngorongoro adventure safaris',
    source: 'Tripadvisor',
    rating: 5,
    title: 'Adventure of a lifetime',
    date: '2020-11',
    quote:
      'It was amazing trip. We’ve seen a lot of animals such as Lions, Elephants, Leopards, Crocodiles, etc. The nature is super beautiful. Christian and Rick did a great job. They arranged everything well according to our schedule. They are good guys with cool communication skills and perfect English. I highly recommend everyone to take safari in Tanzania and use EastWay Adventures services.',
  },
]